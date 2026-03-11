import { Especialidade } from "./types/especialidade";
import { Paciente } from "./types/paciente";
import { StatusConsulta } from "./types/statusConsulta";
import { Consulta } from "./interfaces/consulta";
import { Medico } from "./interfaces/medico";

// Especialidades
const cardiologia: Especialidade = {
    id: 1,
    nome: "Cardiologia",
};

const ortopedia: Especialidade = {
    id: 2,
    nome: "Ortopedia",
};

const pediatria: Especialidade = {
    id: 3,
    nome: "Pediatra",
};

// Médicos
const medico1: Medico = {
    id: 1,
    nome: "Dra. Ana Marques",
    crm: "CRM268246",
    especialidade: pediatria,
    ativo: true,
};

const medico2: Medico = {
    id: 2,
    nome: "Dr. Elton Marques",
    crm: "CRM135268",
    especialidade: pediatria,
    ativo: true,
};


const medico3: Medico = {
    id: 3,
    nome: "Dra. Maria Paula",
    crm: "CRM473709",
    especialidade: ortopedia,
    ativo: true,
};

const medico4: Medico = {
    id: 4,
    nome: "Dra. Ana Oliveira",
    crm: "CRM473743",
    especialidade: cardiologia,
    ativo: true,
};

const medico5: Medico = {
    id: 5,
    nome: "Dr. Pedro Henrique",
    crm: "CRM743188",
    especialidade: ortopedia,
    ativo: true,
};

// Pacientes
const paciente1: Paciente = {
    id: 1,
    nome: "Hector",
    cpf: "999.999.999-99",
    email: "hector@gmail.com",
    telefone: "(11) 99999-9999",
};

const paciente2: Paciente = {
    id: 2,
    nome: "Tomás",
    cpf: "888.888.888-88",
    email: "tomas@gmail.com",
    telefone: "(11) 98888-8888",
};

const paciente3: Paciente = {
    id: 3,
    nome: "André",
    cpf: "777.777.777-77",
    email: "andre@hotmail.com",
    telefone: "(19) 97777-7777",
};


const paciente4: Paciente = {
    id: 4,
    nome: "Moisés",
    cpf: "668.668.668-66",
    email: "moises@amazon.com.br",
    telefone: "(11) 96666-6666",
};


const paciente5: Paciente = {
    id: 5,
    nome: "Guilherme",
    cpf: "555.555.555-55",
    email: "guilherme@gmail.com",
    telefone: "(11) 95555-5555",
};


const paciente6: Paciente = {
    id: 6,
    nome: "Pedro",
    cpf: "444.444.444-44",
    email: "pedro@gmail.com",
    telefone: "(11) 94444-4444",
};


const paciente7: Paciente = {
    id: 7,
    nome: "Erik",
    cpf: "333.333.333-33",
    email: "erik@gmail.com",
    telefone: "(11) 93333-3333",
};


const paciente8: Paciente = {
    id: 8,
    nome: "Henrique",
    cpf: "222.222.222-22",
    email: "henrique@gmail.com",
    telefone: "(11) 92222-2222",
};


const paciente9: Paciente = {
    id: 9,
    nome: "Arthur",
    cpf: "111.111.111-11",
    email: "arthur@gmail.com",
    telefone: "(11) 91111-1111",
};


const paciente10: Paciente = {
    id: 10,
    nome: "Luiz",
    cpf: "000.000.000-00",
    email: "luiz@gmail.com",
    telefone: "(11) 90000-0000",
};

function criarConsulta(
    id: number,
    medico: Medico,
    paciente: Paciente,
    data: Date,
    valor: number
): Consulta {
    return {
        id, medico, paciente, data, valor, status: "agendada",
    };
}

function confirmarConsulta(consulta: Consulta): Consulta{
    return {
        ...consulta,
        status: "confirmada",
    };
}

function cancelarConsulta(consulta: Consulta): Consulta | null {
  if (consulta.status === "realizada") {
    return null;
  }
  return {
    ...consulta,
    status: "cancelada",
  };
}

function exibirConsulta(consulta: Consulta): string {
    const valorFormatado = consulta.valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
    return `
Consulta #${consulta.id}
Médico: ${consulta.medico.nome}
Paciente: ${consulta.paciente.nome}
Especialidade: ${consulta.medico.especialidade.nome}
Data: ${consulta.data.toLocaleDateString("pt-BR")}
Valor: ${valorFormatado}
Status: ${consulta.status}
`;
}

const consulta1 = criarConsulta(
    1,
    medico1,
    paciente1,
    new Date(),
    350
);

const consultaConfirmada = confirmarConsulta(consulta1);
console.log("=== CONSULTA CONFIRMADA ===");
console.log(exibirConsulta(consultaConfirmada));