import { nanoid } from 'nanoid'
import { useEffect, useState } from 'react'

const STORAGE_KEY = 'chat_username'

const ANIMALS = ['Lion', 'Tiger', 'Elephant', 'Giraffe', 'Zebra', 'Kangaroo', 'Panda']

const generateUsername = () => {
  const word = ANIMALS[Math.floor(Math.random() * ANIMALS.length)]
  return `anonymous-${word}-${nanoid(5)}`
}

export const useUsername = () => {
  const [username, setUsername] = useState('')

  useEffect(() => {
    const main = () => {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        setUsername(stored)
        return
      } else {
        const generatedUsername = generateUsername()
        localStorage.setItem(STORAGE_KEY, generatedUsername)
        setUsername(generatedUsername)
      }
    }

    main()
  }, [])

  return {
    username,
  }
}
