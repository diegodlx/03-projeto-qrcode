
const promptSchemaMain = [

    {
        name: "option",
        description: `Escolha o que deseja fazer:\n1 - Gerar um QRCODE\n2 - Gerar um PASSWORD\nSua escolha`,
        pattern: /^[1-2]+$/,
        message: `Opção inválida, favor escolher uma opção válida.`,
        required: true,
    },

];

export {
    promptSchemaMain,
}