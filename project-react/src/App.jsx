import { useState } from 'react'

function App() {
  const [altura, setAltura] = useState('')
  const [peso, setPeso] = useState('')
  const [resultado, setResultado] = useState(null)

  function calcularImc(event) {
    event.preventDefault()

    const alturaNum = parseFloat(altura.replace(',', '.'))
    const pesoNum = parseFloat(peso.replace(',', '.'))

    if (!alturaNum || !pesoNum || alturaNum <= 0 || pesoNum <= 0) {
      setResultado({
        imc: null,
        classificacao: 'Informe valores válidos de altura e peso.',
      })
      return
    }

    const imc = pesoNum / (alturaNum * alturaNum)
    const imcFormatado = imc.toFixed(2)

    let classificacao = ''
    if (imc < 18.5) classificacao = 'Magreza'
    else if (imc < 25) classificacao = 'Normal'
    else if (imc < 30) classificacao = 'Sobrepeso'
    else if (imc < 35) classificacao = 'Obesidade grau I'
    else if (imc < 40) classificacao = 'Obesidade grau II'
    else classificacao = 'Obesidade grau III'

    setResultado({
      imc: imcFormatado,
      classificacao,
    })
  }

  function limpar() {
    setAltura('')
    setPeso('')
    setResultado(null)
  }

  return (
    <main style={{ padding: '24px', maxWidth: '460px', margin: '0 auto' }}>
      <h1>Calculadora</h1>
      <h2 style={{ marginTop: '4px', marginBottom: '20px' }}>IMC</h2>

      <form onSubmit={calcularImc} style={{ display: 'grid', gap: '12px' }}>
        <label>
          Altura (metros)
          <input
            type="text"
            value={altura}
            onChange={(e) => setAltura(e.target.value)}
            placeholder="Ex: 1.75"
            required
            style={{ width: '100%', padding: '8px', marginTop: '4px' }}
          />
        </label>

        <label>
          Peso (kg)
          <input
            type="text"
            value={peso}
            onChange={(e) => setPeso(e.target.value)}
            placeholder="Ex: 70.5"
            required
            style={{ width: '100%', padding: '8px', marginTop: '4px' }}
          />
        </label>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button type="submit" style={{ flex: 1, padding: '10px' }}>
            Calcular IMC
          </button>
          <button type="button" onClick={limpar} style={{ flex: 1, padding: '10px' }}>
            Limpar
          </button>
        </div>
      </form>

      {resultado && (
        <section style={{ marginTop: '20px', borderTop: '1px solid #ccc', paddingTop: '16px' }}>
          {resultado.imc ? (
            <>
              <h2>Seu IMC: {resultado.imc}</h2>
              <p>Classificação: <strong>{resultado.classificacao}</strong></p>
            </>
          ) : (
            <p style={{ color: '#c00' }}>{resultado.classificacao}</p>
          )}

          <div style={{ marginTop: '12px', textAlign: 'left' }}>
            <p><strong>Tabela de classificação:</strong></p>
            <ul>
              <li>Menor que 18.5: Magreza</li>
              <li>18.5–24.9: Normal</li>
              <li>25–29.9: Sobrepeso</li>
              <li>30–34.9: Obesidade grau I</li>
              <li>35–39.9: Obesidade grau II</li>
              <li>40 ou mais: Obesidade grau III</li>
            </ul>
          </div>
        </section>
      )}
    </main>
  )
}

export default App
