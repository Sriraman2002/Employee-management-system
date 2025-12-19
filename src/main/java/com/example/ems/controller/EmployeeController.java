package com.example.ems.controller;
import java.util.List;
import org.springframework.web.bind.annotation.*;
import com.example.ems.entity.Employee;
import com.example.ems.service.EmployeeService;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin("*")
public class EmployeeController {
 private final EmployeeService service;
 
 public EmployeeController(EmployeeService service){this.service=service;}
 @PostMapping public Employee add(@RequestBody Employee e){return service.saveEmployee(e);}
 @GetMapping public List<Employee> all(){return service.getAllEmployees();}
 @DeleteMapping("/{id}") public void del(@PathVariable Long id){service.deleteEmployee(id);}
}