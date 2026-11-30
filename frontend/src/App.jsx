import { useEffect, useState } from 'react'
import './App.css'

function Header() {
  const currentPage = window.location.pathname
  const links = [
    { title: 'Home', url: '/' },
    { title: 'About', url: '/about' },
    { title: 'Service', url: '/service' },
    { title: 'Contact', url: '/contact' },
    { title: 'Products', url: '/products' },
  ]

  return (
    <header className="header">
      <a className="logo" href="/">Student Shop</a>
      <nav>
        {links.map((link) => (
          <a
            key={link.url}
            href={link.url}
            aria-current={currentPage === link.url ? 'page' : undefined}
          >
            {link.title}
          </a>
        ))}
      </nav>
    </header>
  )
}

function ProductList({ products }) {
  return (
    <div className="product-list">
      {products.map((product) => (
        <article className="product-card" key={product.id}>
          <a href={`/products/${product.id}`}>
            <img src={product.image} alt={product.name} />
          </a>
          <p className="category">{product.category}</p>
          <h2><a href={`/products/${product.id}`}>{product.name}</a></h2>
          <p>${product.price.toFixed(2)}</p>
        </article>
      ))}
    </div>
  )
}

function HomePage({ products }) {
  return (
    <main className="container">
      <h1>Welcome to Student Shop</h1>
      <p>Browse bags, pants, and laptops.</p>
      <ProductList products={products} />
    </main>
  )
}

function ProductsPage({ products }) {
  return (
    <main className="container">
      <h1>Products</h1>
      <ProductList products={products} />
    </main>
  )
}

function ProductDetailsPage({ product }) {
  if (!product) {
    return <main className="container"><p>Product not found.</p><a href="/products">Back to products</a></main>
  }

  return (
    <main className="container product-details">
      <a href="/products">← Back to products</a>
      <img src={product.image} alt={product.name} />
      <div>
        <p className="category">{product.category}</p>
        <h1>{product.name}</h1>
        <p>${product.price.toFixed(2)}</p>
        <p>{product.description}</p>
        <p>Color: {product.color}</p>
      </div>
    </main>
  )
}

function AboutPage() {
  return (
    <main className="container">
      <h1>About us</h1>
      <p>Student Shop is a simple online store built as a full-stack learning project.</p>
    </main>
  )
}

function ServicePage() {
  return (
    <main className="container">
      <h1>Service</h1>
      <p>We offer product support and help with orders.</p>
      <p>Contact us if you have a question about a product.</p>
    </main>
  )
}

function ContactPage() {
  return (
    <main className="container">
      <h1>Contact</h1>
      <p>Email us at <a href="mailto:hello@studentshop.example">hello@studentshop.example</a>.</p>
    </main>
  )
}

function App() {
  const [products, setProducts] = useState([])
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetch('/api/products')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Could not load products')
        }
        return response.json()
      })
      .then(setProducts)
      .catch((requestError) => setError(requestError.message))
      .finally(() => setIsLoading(false))
  }, [])

  const path = window.location.pathname
  const productId = path.startsWith('/products/') ? path.split('/')[2] : ''
  const product = products.find((item) => item.id === productId)

  let page
  if (isLoading) {
    page = <main className="container"><p>Loading products...</p></main>
  } else if (error) {
    page = <main className="container"><p className="error">{error}</p></main>
  } else if (path === '/') {
    page = <HomePage products={products} />
  } else if (path === '/products') {
    page = <ProductsPage products={products} />
  } else if (path.startsWith('/products/')) {
    page = <ProductDetailsPage product={product} />
  } else if (path === '/about') {
    page = <AboutPage />
  } else if (path === '/service') {
    page = <ServicePage />
  } else if (path === '/contact') {
    page = <ContactPage />
  } else {
    page = <main className="container"><h1>Page not found</h1><a href="/">Go home</a></main>
  }

  return (
    <>
      <Header />
      {page}
      <footer className="footer">Student Shop · Full-stack learning project</footer>
    </>
  )
}

export default App
