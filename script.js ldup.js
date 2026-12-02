document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('leadForm');
    const formWrapper = document.getElementById('formWrapper');
    const successScreen = document.getElementById('successScreen');
    const btnVoltar = document.getElementById('btnVoltar');

    // Validação de E-mail
    function isValidEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email.trim());
    }

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        let isValid = true;

        // Elementos de campos
        const nome = document.getElementById('nome');
        const email = document.getElementById('email');
        const telefone = document.getElementById('telefone');
        const servico = document.getElementById('servico');
        const privacidade = document.getElementById('privacidade');

        // Mensagens de erro
        const errNome = document.getElementById('error-nome');
        const errEmail = document.getElementById('error-email');
        const errTelefone = document.getElementById('error-telefone');
        const errServico = document.getElementById('error-servico');
        const errPrivacidade = document.getElementById('error-privacidade');

        // Resetar erros
        errNome.textContent = '';
        errEmail.textContent = '';
        errTelefone.textContent = '';
        errServico.textContent = '';
        errPrivacidade.textContent = '';

        // Validação Nome
        if (!nome.value.trim()) {
            errNome.textContent = 'O campo nome completo é obrigatório.';
            isValid = false;
        }

        // Validação E-mail
        if (!email.value.trim()) {
            errEmail.textContent = 'O campo e-mail é obrigatório.';
            isValid = false;
        } else if (!isValidEmail(email.value)) {
            errEmail.textContent = 'Por favor, informe um e-mail válido.';
            isValid = false;
        }

        // Validação Telefone
        if (!telefone.value.trim()) {
            errTelefone.textContent = 'O campo telefone/WhatsApp é obrigatório.';
            isValid = false;
        }

        // Validação Serviço
        if (!servico.value.trim()) {
            errServico.textContent = 'O campo serviço de interesse é obrigatório.';
            isValid = false;
        }

        // Validação Privacidade (LGPD)
        if (!privacidade.checked) {
            errPrivacidade.textContent = 'Você deve aceitar o aviso de privacidade para continuar.';
            isValid = false;
        }

        // Se tudo estiver válido, simula o envio com sucesso
        if (isValid) {
            const btnSubmit = document.getElementById('btnSubmit');
            btnSubmit.disabled = true;
            btnSubmit.textContent = 'Enviando...';

            setTimeout(() => {
                // Ocultar formulário e exibir tela de sucesso conforme especificado
                formWrapper.classList.add('hidden');
                successScreen.classList.remove('hidden');
                
                // Limpar formulário e reativar botão
                form.reset();
                btnSubmit.disabled = false;
                btnSubmit.textContent = 'Enviar solicitação';
            }, 800);
        }
    });

    // Botão de retorno da tela de sucesso
    btnVoltar.addEventListener('click', () => {
        successScreen.classList.add('hidden');
        formWrapper.classList.remove('hidden');
    });
});