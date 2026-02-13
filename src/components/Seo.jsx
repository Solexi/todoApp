import { useEffect } from 'react'

function Seo({ title, description }) {
  useEffect(() => {
    if (title) {
      document.title = `${title} | Todo App`
    }

    if (description) {
      let metaDescription = document.querySelector('meta[name="description"]')

      if (!metaDescription) {
        metaDescription = document.createElement('meta')
        metaDescription.name = 'description'
        document.head.appendChild(metaDescription)
      }

      metaDescription.content = description
    }
  }, [title, description])

  return null
}

export default Seo
