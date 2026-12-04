package com.hufs.cardatabase.web;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.hufs.cardatabase.domain.Car;
import com.hufs.cardatabase.domain.CarRepository;


@RestController("carDataController")
public class CarController {
	private final CarRepository repository;
	
	public CarController(CarRepository repository) {
		super();
		this.repository = repository;
	}


	@GetMapping("/cars")
	public Iterable<Car> getCars() {
		return repository.findAll();
		
	}

}
