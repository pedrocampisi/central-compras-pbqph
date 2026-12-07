import { beforeEach, describe, expect, it, vi } from 'vitest';

/**
 * CTO-D1041 §4.1 e §4.3: o fornecedor NOVO entra pela função do Banco
 * `core.cadastrar_fornecedor_novo` (contrato na carta D1041a, 30/11/2026); a
 * edição continua no `upsert` com `id`. Banco falso que anota cada chamada e
 * devolve o que o teste mandar: nada sai daqui. CNPJs e empresas INVENTADOS.
 */

const banco = vi.hoisted(() => ({
  chamadas: [] as Array<{ onde: string; args?: unknown }>,
  resposta: { data: null as unknown, error: null as unknown },
}));
vi.mock('../../src/services/supabase/client', () => {
  function esquema(nome: string) {
    return {
      rpc(funcao: string, args: unknown) {
        banco.chamadas.push({ onde: `${nome}.rpc.${funcao}`, args });
        return Promise.resolve(banco.resposta);
      },
      from(tabela: string) {
        const b: Record<string, unknown> = {};
        for (const m of ['select', 'insert', 'upsert', 'update', 'eq', 'is']) {
          b[m] = (args?: unknown) => {
            banco.chamadas.push({ onde: `${nome}.${tabela}.${m}`, args });
            return b;
          };
        }
        b['single'] = () => b;
        b['maybeSingle'] = () => b;
        b['then'] = (ok: (r: unknown) => unknown) => ok({ data: { id: 'uuid-antigo' }, error: null });
        return b;
      },
    };
  }
  return { supabase: {}, core: () => esquema('core'), compras: () => esquema('compras') };
});
vi.mock('../../src/services/storage/umaObra', () => ({ obraDaMascara: () => null }));

import { cadastrarFornecedorNovo, salvarFornecedor, TravaDoBanco } from '../../src/services/supabase/dados';
import { argumentosDoFornecedorNovo } from '../../src/services/supabase/linhas';
import { normalizeFornecedor } from '../../src/domain/normalize';

const novo = () =>
  normalizeFornecedor({
    id: 'forn-1',
    razao_social: 'AURORA TINTAS LTDA (teste)',
    nome_fantasia: 'Aurora Tintas',
    cnpj: '98.765.436/0001-76',
    telefones: ['(34) 3333-0000', ''],
    endereco: { cidade: 'Uberlândia', uf: 'MG' },
  });

// As chaves que o contrato aceita, nem uma a mais (o banco recusa as outras).
const CHAVES = [
  'razao_social', 'nome_fantasia', 'documento', 'inscricao_estadual', 'email', 'telefones',
  'contato_responsavel', 'logradouro', 'numero', 'complemento', 'bairro', 'cidade', 'uf', 'cep',
  'observacoes', 'ativo',
].sort();

beforeEach(() => {
  banco.chamadas.length = 0;
  banco.resposta = {
    data: { desfecho: 'criado', fornecedor_id: 'uuid-novo', razao_social: 'AURORA', candidato_recusado: null },
    error: null,
  };
});

describe('D1041 — os argumentos da função', () => {
  it('só as chaves do contrato: sem id e sem fornece_material', () => {
    const { p_fornecedor } = argumentosDoFornecedorNovo(novo());
    expect(Object.keys(p_fornecedor).sort()).toEqual(CHAVES);
    expect(p_fornecedor['documento']).toBe('98765436000176');
    expect(p_fornecedor['telefones']).toEqual(['(34) 3333-0000']);
  });
  it('nem com um id de verdade no formulário o id vai junto', () => {
    expect(Object.keys(argumentosDoFornecedorNovo({ ...novo(), id: 'uuid-qualquer' }).p_fornecedor).sort()).toEqual(CHAVES);
  });
  it('o apelido da empresa é o nome fantasia; vazio vai nulo, e o banco pede o nome', () => {
    expect(argumentosDoFornecedorNovo(novo()).p_apelido_empresa).toBe('Aurora Tintas');
    expect(argumentosDoFornecedorNovo({ ...novo(), nome_fantasia: '  ' }).p_apelido_empresa).toBeNull();
  });
});

describe('D1041 — quem vai por onde', () => {
  it('o novo chama a função, e só ela: nem upsert, nem a empresa-mãe daqui', async () => {
    const r = await cadastrarFornecedorNovo(novo());
    expect(r).toEqual({ id: 'uuid-novo', jaExistia: false, razaoSocial: 'AURORA', tinhaPedidoRecusado: false });
    expect(banco.chamadas.map((c) => c.onde)).toEqual(['core.rpc.cadastrar_fornecedor_novo']);
    expect(banco.chamadas[0]!.args).toEqual(argumentosDoFornecedorNovo(novo()));
  });
  it('um novo que chegue ao salvarFornecedor também vai pela função', async () => {
    expect(await salvarFornecedor(novo())).toBe('uuid-novo');
    expect(banco.chamadas.map((c) => c.onde)).toEqual(['core.rpc.cadastrar_fornecedor_novo']);
  });
  it('a edição continua no upsert com id, sem a função e sem mexer no material', async () => {
    const antigo = { ...novo(), id: 'uuid-antigo' };
    expect(await salvarFornecedor(antigo)).toBe('uuid-antigo');
    expect(banco.chamadas.map((c) => c.onde)).toEqual(['core.fornecedores.upsert', 'core.fornecedores.select']);
    const linha = banco.chamadas[0]!.args as Record<string, unknown>;
    expect(linha['id']).toBe('uuid-antigo');
    expect('fornece_material' in linha).toBe(false);
  });
});

describe('D1041 — o que a função devolve', () => {
  it('ja_existia: devolve o que existe e diz que nada mudou', async () => {
    banco.resposta = { data: { desfecho: 'ja_existia', fornecedor_id: 'uuid-velho', razao_social: 'BETA LTDA' }, error: null };
    expect(await cadastrarFornecedorNovo(novo())).toMatchObject({ id: 'uuid-velho', jaExistia: true, razaoSocial: 'BETA LTDA' });
  });
  it('o pedido recusado antes aparece', async () => {
    banco.resposta = { data: { desfecho: 'criado', fornecedor_id: 'u', candidato_recusado: 'cand-1' }, error: null };
    expect((await cadastrarFornecedorNovo(novo())).tinhaPedidoRecusado).toBe(true);
  });
  it('resposta sem fornecedor é falha, não um id vazio', async () => {
    banco.resposta = { data: { desfecho: 'criado' }, error: null };
    await expect(cadastrarFornecedorNovo(novo())).rejects.toThrow(/não devolveu o fornecedor/);
  });
});

describe('D1041 §4.3 — as recusas novas', () => {
  it.each([
    ['documento_invalido', '23514', 'O CNPJ (ou CPF) não confere: os dígitos verificadores não batem. Confira o número e tente de novo.'],
    ['razao_social_vazia', '23514', 'Preencha a razão social do fornecedor.'],
    ['apelido_da_empresa', '23514', 'Esta empresa ainda não está cadastrada. Dê o nome pelo qual a equipe a conhece (o nome fantasia) e grave de novo.'],
    ['sem_permissao', '42501', 'Seu acesso não cadastra fornecedor. Peça a quem cuida do cadastro.'],
  ])('%s: a pessoa lê só a frase do Banco, sem o código', async (codigo, sqlstate, frase) => {
    banco.resposta = { data: null, error: { code: sqlstate, message: `${codigo}: detalhe técnico`, hint: frase } };
    const erro = await cadastrarFornecedorNovo(novo()).catch((e: unknown) => e);
    expect(erro).toBeInstanceOf(TravaDoBanco);
    expect((erro as Error).message).toBe(frase);
  });
  it('campo_desconhecido é erro de programa: sobe cru', async () => {
    banco.resposta = { data: null, error: { code: '22023', message: 'campo_desconhecido: fornece_material', hint: null } };
    const erro = await cadastrarFornecedorNovo(novo()).catch((e: unknown) => e);
    expect(erro).not.toBeInstanceOf(TravaDoBanco);
    expect((erro as Error).message).toBe('Falha ao cadastrar fornecedor: campo_desconhecido: fornece_material');
  });
  it('outro código, mesmo com dica, não vira frase de gente', async () => {
    banco.resposta = { data: null, error: { code: '22023', message: 'campo_desconhecido: x', hint: 'dica técnica' } };
    const erro = await cadastrarFornecedorNovo(novo()).catch((e: unknown) => e);
    expect(erro).not.toBeInstanceOf(TravaDoBanco);
  });
  it('23514 sem frase (um CHECK comum) também sobe cru', async () => {
    banco.resposta = { data: null, error: { code: '23514', message: 'fornecedores_uf_check', hint: '' } };
    const erro = await cadastrarFornecedorNovo(novo()).catch((e: unknown) => e);
    expect(erro).not.toBeInstanceOf(TravaDoBanco);
  });
});
