const cars = [
  { id: 1, brand: 'Ford', model: 'Mustang' },
  { id: 2, brand: 'Volkswagen', model: 'Beetle' },
  { id: 3, brand: 'Tesla', model: 'Model S' },
]

function MyTable() {
  return (
    <section className="component-card" aria-labelledby="table-heading">
      <h2 id="table-heading">자동차 정보</h2>
      <table className="car-table">
        <caption>브랜드별 자동차 모델</caption>
        <thead>
          <tr>
            <th scope="col">브랜드</th>
            <th scope="col">모델</th>
          </tr>
        </thead>
        <tbody>
          {cars.map((car) => (
            <tr key={car.id}>
              <td>{car.brand}</td>
              <td>{car.model}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

export default MyTable
