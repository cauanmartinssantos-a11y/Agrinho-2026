document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form-contato');

    form.addEventListener('submit', (event) => {
        // Impede o recarregamento padrão da página
        event.preventDefault();

        // Coleta os valores digitados
        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;

        // Validação simples e feedback interativo
        if (nome && email) {
            alert(`Obrigado pelo contato, ${nome}! Nossa equipe do AgroTech responderá em breve no e-mail: ${email}.`);
            
            // Limpa o formulário após o envio bem-sucedido
            form.reset();
        } else {
            alert('Por favor, preencha todos os campos obrigatórios.');
        }
    });
});
