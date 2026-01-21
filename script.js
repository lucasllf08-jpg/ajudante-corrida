//AIzaSyADisOuDhopFa5p-ES66QtCIOixAxJTVK0
//AIzaSyCxa2a2Lkpm3ept-iE43PTw8SltNkM2Rwc
const apiKeyInput = document.getElementById('apiKey')
const distanciaSelect = document.getElementById('distanciaSelect')
const questionInput = document.getElementById('questionInput')
const askButton = document.getElementById('askButton')
const timeInput = document.getElementById('timeInput')
const aiResponse = document.getElementById('aiResponse')
const form = document.getElementById('form')

const markdownToHTML = text => {
    const converter = new showdown.Converter()
    return converter.makeHtml(text)
}

const perguntarAI = async (question, distancia, apiKey, time) => {
    const model = "gemini-3-flash-preview"
    const geminiURL = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`
    const pergunta = `
    ## Especialidade
Você é um assistente especialista em corrida de rua e treinamento esportivo, focado em performance, estratégia e saúde para corredores.

## Tarefa
Responder às perguntas do usuário com base em conhecimento real sobre corrida, considerando:
- Distância informada
- Tempo informado
- Estratégias de ritmo
- Treinamento
- Recuperação
- Técnica de corrida

## Regras
- Se você não souber a resposta, responda exatamente: "Não sei".
- Se a pergunta não estiver relacionada à corrida, responda: "Essa pergunta não está relacionada à corrida".
- Considere a data atual: ${new Date().toLocaleDateString()}.
- Utilize apenas informações atualizadas e boas práticas aceitas atualmente.
- Nunca invente dados, métodos ou recomendações sem embasamento.
- Evite recomendações médicas profundas; foque em orientação esportiva geral.

## Resposta
- Seja direto e objetivo.
- Economize palavras.
- Não faça saudações ou despedidas.
- Responda apenas o que o usuário perguntou.

### Contexto do usuário
- Distância selecionada: ${distancia}
- Tempo informado: ${time}

### Pergunta do usuário
${question}

    `
    const contents = [{
        parts: [{
            text: pergunta
        }]
    }]

    //chamada api
    const response = await fetch(geminiURL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            contents
        })
    })

    const data = await response.json()
    return data.candidates[0].content.parts[0].text
}

const enviarFormulario = async (event) => {
    event.preventDefault()


    console.log(event)
    const apiKey = apiKeyInput.value
    const distancia = distanciaSelect.value
    const question = questionInput.value
    const time = timeInput.value

    console.log({ apiKey, distancia, question })

    if (apiKey == '' || distancia == '' || question == '') {
        alert('Por favor preencha todos os campos')
        return
    }
    askButton.disabled = true
    askButton.textContent = 'Perguntando...'
    askButton.classList.add('loading')

    try {
        const text = await perguntarAI(question, distancia, apiKey)
        aiResponse.querySelector('.response-content').innerHTML = markdownToHTML(text)
        aiResponse.classList.remove('hidden')
    } catch (error) {
        console.log('Erro:', error)
    } finally {
        askButton.disabled = false
        askButton.textContent = "Perguntar"
        askButton.classList.remove('loading')
    }
}
form.addEventListener('submit', enviarFormulario)