import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';

/**
 * CTO-D1041 §4.2: a gaveta do fornecedor confere os dígitos do CNPJ antes de
 * mandar, e diz em português o que está errado. O Tiago foi barrado no
 * "+ Novo Fornecedor"; a tela passa a pegar o número trocado antes do banco.
 * CNPJs e empresas INVENTADOS; banco falso.
 */

const salvar = vi.fn(async () => 'f-antigo');
const cadastrar = vi.fn(async (): Promise<unknown> => ({ id: 'f-novo', jaExistia: false, razaoSocial: '', tinhaPedidoRecusado: false }));
vi.mock('../../src/services/supabase/client', () => ({
  supabase: { auth: { getSession: async () => ({ data: { session: null } }) } },
  core: () => ({}),
  compras: () => ({}),
}));
vi.mock('../../src/services/supabase/sync', () => ({ recarregarDados: vi.fn(async () => {}) }));
vi.mock('../../src/services/supabase/dados', async (original) => ({
  TravaDoBanco: (await original<typeof import('../../src/services/supabase/dados')>()).TravaDoBanco,
  salvarFornecedor: (...a: unknown[]) => salvar(...(a as [])),
  cadastrarFornecedorNovo: (...a: unknown[]) => cadastrar(...(a as [])),
}));

import { FornecedorDrawer } from '../../src/features/fornecedores/FornecedorDrawer';
import { normalizeFornecedor } from '../../src/domain/normalize';
import { problemaDoCnpj, confereOCnpj } from '../../src/domain/fornecedores';
import { useAuthStore } from '../../src/stores/useAuthStore';
import { useUiStore } from '../../src/stores/useUiStore';

const CERTO = '11.222.333/0001-81';
const TROCADO = '11.222.333/0001-18';

// O Field não liga o rótulo ao campo (não há htmlFor): acha-se o campo pela caixa do rótulo.
const campo = (rotulo: string | RegExp) =>
  screen.getByText(rotulo, { selector: 'label' }).closest('.cp-campo')!.querySelector('input') as HTMLInputElement;

function abrirNovo() {
  render(<FornecedorDrawer open fornecedor={null} onClose={() => {}} />);
  fireEvent.change(campo(/Razão Social/), { target: { value: 'AURORA TINTAS LTDA (teste)' } });
}
const cnpj = () => campo('CNPJ');
const criar = () => fireEvent.click(screen.getByRole('button', { name: 'Criar' }));

beforeEach(() => {
  salvar.mockClear();
  cadastrar.mockClear();
  useAuthStore.setState({ perfil: { papel: 'admin' } as never });
  useUiStore.setState({ toasts: [] } as never);
});

describe('CTO-D1041 §4.2 — a regra do CNPJ', () => {
  it('o certo passa, com ou sem pontuação; em branco não é problema', () => {
    expect(problemaDoCnpj(CERTO)).toBe('');
    expect(problemaDoCnpj('11222333000181')).toBe('');
    expect(problemaDoCnpj('  ')).toBe('');
  });
  it('cada erro tem a sua frase', () => {
    expect(problemaDoCnpj(TROCADO)).toMatch(/^Este CNPJ não confere: os dois últimos números não batem/);
    expect(problemaDoCnpj('11.222.333/0001-8')).toBe('O CNPJ tem 14 números, e este tem 13. Confira o que foi digitado.');
    expect(problemaDoCnpj('00.000.000/0000-00')).toBe('Este CNPJ não existe: são 14 números iguais.');
    expect(problemaDoCnpj('12.ABC.345/01DE-35')).toMatch(/^Este CNPJ tem letras/);
  });
  it('um dígito do meio trocado também não passa, nem só o último', () => {
    expect(problemaDoCnpj('11.222.334/0001-81')).not.toBe('');
    expect(problemaDoCnpj('11.222.333/0001-80')).not.toBe('');
  });
  it('o resto menor que 2 dá dígito 0, nos dois dígitos (a conta da Receita)', () => {
    // 0505: o primeiro resto é 0; 1820: o segundo é 1; 1900: os dois são 0.
    for (const c of ['11.222.333/0005-05', '11.222.333/0018-20', '11.222.333/0019-00']) expect(problemaDoCnpj(c)).toBe('');
  });
  it('confere no cadastro novo sempre; na edição, só se o CNPJ mudou', () => {
    expect(confereOCnpj(true, undefined, '')).toBe(true);
    expect(confereOCnpj(false, '11222333000118', '11.222.333/0001-18')).toBe(false);
    expect(confereOCnpj(false, '11222333000118', '11.222.333/0001-81')).toBe(true);
  });
});

describe('CTO-D1041 §4.2 — a gaveta confere antes de mandar', () => {
  it('o CNPJ trocado: a frase aparece embaixo do campo ao sair dele, e o "Criar" não manda', async () => {
    abrirNovo();
    fireEvent.change(cnpj(), { target: { value: TROCADO } });
    expect(document.querySelector('[data-problema-do-cnpj]')).toBeNull();
    fireEvent.blur(cnpj());
    const aviso = document.querySelector('[data-problema-do-cnpj]')!;
    expect(aviso.textContent).toMatch(/^Este CNPJ não confere/);
    expect(cnpj().getAttribute('aria-invalid')).toBe('true');
    expect(cnpj().getAttribute('aria-describedby')).toBe(aviso.id);
    criar();
    expect(cadastrar).not.toHaveBeenCalled();
  });

  it('ao gravar sem ter saído do campo, a frase aparece também', () => {
    abrirNovo();
    fireEvent.change(cnpj(), { target: { value: '11.222.333/0001' } });
    criar();
    expect(document.querySelector('[data-problema-do-cnpj]')!.textContent).toBe(
      'O CNPJ tem 14 números, e este tem 12. Confira o que foi digitado.',
    );
    expect(cadastrar).not.toHaveBeenCalled();
  });

  it('corrigido, a frase some e o cadastro vai', async () => {
    abrirNovo();
    fireEvent.change(cnpj(), { target: { value: TROCADO } });
    fireEvent.blur(cnpj());
    fireEvent.change(cnpj(), { target: { value: CERTO } });
    expect(document.querySelector('[data-problema-do-cnpj]')).toBeNull();
    expect(cnpj().getAttribute('aria-invalid')).toBe('false');
    criar();
    await waitFor(() => expect(cadastrar).toHaveBeenCalledTimes(1));
  });

  it('a edição de um cadastro antigo com CNPJ errado, sem mexer no CNPJ, continua gravando', async () => {
    const antigo = normalizeFornecedor({ id: 'f-antigo', razao_social: 'BETA CONCRETO (teste)', cnpj: '11222333000118' });
    render(<FornecedorDrawer open fornecedor={antigo} onClose={() => {}} />);
    fireEvent.change(campo('Telefone 1'), { target: { value: '(34) 3333-0000' } });
    fireEvent.blur(cnpj());
    expect(document.querySelector('[data-problema-do-cnpj]')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Salvar' }));
    await waitFor(() => expect(salvar).toHaveBeenCalledTimes(1));
  });
});

describe('CTO-D1041 §4.1 — o novo vai pela função do Banco; a edição, não', () => {
  const toasts = () => useUiStore.getState().toasts.map((t) => `${t.tone}: ${t.message}`);
  function novoCerto(aoCriar = vi.fn()) {
    render(<FornecedorDrawer open fornecedor={null} onClose={() => {}} aoCriar={aoCriar} />);
    fireEvent.change(campo(/Razão Social/), { target: { value: 'AURORA TINTAS LTDA (teste)' } });
    fireEvent.change(cnpj(), { target: { value: '98.765.436/0001-76' } });
    return aoCriar;
  }

  it('o "Criar" chama a função, e não o upsert; volta o id para qualificar', async () => {
    const aoCriar = novoCerto();
    criar();
    await waitFor(() => expect(aoCriar).toHaveBeenCalledWith('f-novo'));
    expect(cadastrar).toHaveBeenCalledTimes(1);
    expect(salvar).not.toHaveBeenCalled();
    expect(toasts()).toContain('success: Fornecedor criado.');
  });

  it('CNPJ que já é fornecedor: diz que nada mudou e abre o que existe', async () => {
    cadastrar.mockResolvedValueOnce({ id: 'f-velho', jaExistia: true, razaoSocial: 'BETA LTDA (teste)', tinhaPedidoRecusado: false });
    const aoCriar = novoCerto();
    criar();
    await waitFor(() => expect(aoCriar).toHaveBeenCalledWith('f-velho'));
    expect(toasts()).toContain('info: Este CNPJ já está cadastrado, como BETA LTDA (teste). Nada foi criado nem mudado.');
  });

  it('o pedido recusado antes é avisado, e o cadastro entra', async () => {
    cadastrar.mockResolvedValueOnce({ id: 'f-novo', jaExistia: false, razaoSocial: '', tinhaPedidoRecusado: true });
    novoCerto();
    criar();
    await waitFor(() => expect(toasts().some((t) => t.startsWith('success: Fornecedor criado. Este CNPJ tinha um pedido'))).toBe(true));
  });

  it('a recusa do Banco aparece com a frase dele, e a gaveta fica aberta', async () => {
    const frase = 'Esta empresa ainda não está cadastrada. Dê o nome pelo qual a equipe a conhece (o nome fantasia) e grave de novo.';
    const { TravaDoBanco } = await import('../../src/services/supabase/dados');
    cadastrar.mockRejectedValueOnce(new TravaDoBanco(frase));
    const fechar = vi.fn();
    render(<FornecedorDrawer open fornecedor={null} onClose={fechar} />);
    fireEvent.change(campo(/Razão Social/), { target: { value: 'AURORA TINTAS LTDA (teste)' } });
    criar();
    await waitFor(() => expect(toasts()).toContain(`error: ${frase}`));
    expect(fechar).not.toHaveBeenCalled();
  });

  it('a edição grava pelo caminho de sempre, sem a função', async () => {
    const antigo = normalizeFornecedor({ id: 'f-antigo', razao_social: 'BETA CONCRETO (teste)', cnpj: '11222333000181' });
    render(<FornecedorDrawer open fornecedor={antigo} onClose={() => {}} />);
    fireEvent.click(screen.getByRole('button', { name: 'Salvar' }));
    await waitFor(() => expect(salvar).toHaveBeenCalledTimes(1));
    expect(cadastrar).not.toHaveBeenCalled();
    expect(toasts()).toContain('success: Fornecedor atualizado.');
  });
});
