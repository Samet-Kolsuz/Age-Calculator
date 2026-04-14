import './App.css'
import Icon from '../src/assets/icon.svg'
import { useState } from 'react'

const App = () => {
  const [calculator, setCalculator] = useState({
    year: '',
    month: '',
    day: '',
  })

  const [result, setResult] = useState({
    years: '--',
    months: '--',
    days: '--',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setCalculator((prev) => ({ ...prev, [name]: value }))
  }

  const hesaplaYas = () => {
    const day = Number(calculator.day)
    const month = Number(calculator.month)
    const year = Number(calculator.year)

    if (!day || !month || !year) {
      setResult({ years: '--', months: '--', days: '--' })
      return
    }

    const birthDate = new Date(year, month - 1, day)
    const today = new Date()

    const gecersizTarih =
      birthDate.getFullYear() !== year ||
      birthDate.getMonth() !== month - 1 ||
      birthDate.getDate() !== day ||
      birthDate > today

    if (gecersizTarih) {

      setResult({ years: '--', months: '--', days: '--' })
      return
    }

    let years = today.getFullYear() - year
    let months = today.getMonth() - (month - 1)
    let days = today.getDate() - day

    if (days < 0) {
      const oncekiAyinGunSayisi = new Date(
        today.getFullYear(),
        today.getMonth(),
        0
      ).getDate()
      days += oncekiAyinGunSayisi
      months -= 1
    }

    if (months < 0) {
      months += 12
      years -= 1
    }

    setResult({ years, months, days })
  }

  return (
    <div className='body-container'>
      <div className='calculater-container'>
        <div>
          <h1>DAY</h1>
          <input
            type='number'
            name='day'
            id='day'
            value={calculator.day}
            onChange={handleChange}
            placeholder='DD'
            {...((calculator.day < 1 || calculator.day > 31) && {
              style: { borderColor: 'red' },
            })}
          />
        </div>
        <div>
          <h1>MONTH</h1>
          <input
            type='number'
            name='month'
            id='month'
            value={calculator.month}
            onChange={handleChange}
            placeholder='MM'
            {...((calculator.month < 1 || calculator.month > 12) && {
              style: { borderColor: 'red' },
            })}
          />
        </div>
        <div>
          <h1>YEAR</h1>
          <input
            type='number'
            name='year'
            id='year'
            value={calculator.year}
            onChange={handleChange}
            placeholder='YYYY'
            {...((calculator.year < 1 || calculator.year > new Date().getFullYear()) && {
              style: { borderColor: 'red' },
            })}
          />
        </div>
      </div>
      <div>
        <div className='border'>
          <button onClick={hesaplaYas}>
            <img src={Icon} alt='icon' />
          </button>
        </div>
        <div>
          <p>{result.years} <span>years</span></p>
          <p>{result.months} <span>months</span></p>
          <p>{result.days} <span>days</span></p>
        </div>
      </div>
    </div>
  )
}

export default App