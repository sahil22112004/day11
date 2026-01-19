import { fetchProductById } from '../../service/productApi'

export default async function ProductPage({ params }: any) {
  const p = await fetchProductById(params.id)

  return (
    <div style={{ padding: 20 }}>
      <img src={p.thumbnail} width={200} />
      <h2>{p.title}</h2>
      <p>{p.category}</p>
      <p>{p.price}</p>
      <p>{p.description}</p>
    </div>
  )
}
