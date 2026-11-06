function MyList() {
	const count = 100
	const data = []
	for (let index = 1; index <= count; index += 1) {
		data.push(index)
	}
	return (
		<>
			<h2>This is my first List</h2>
			<ul>
				{data.map((item) => (
					<li key={item}>list item {item}</li>
				))}
				<li> 202000422</li>
			</ul>
		</>
	)
}

export default MyList
  