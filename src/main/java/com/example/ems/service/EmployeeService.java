package com.example.ems.service;
import java.util.List;
import com.example.ems.entity.Employee;

public interface EmployeeService {
 Employee saveEmployee(Employee employee);
 List<Employee> getAllEmployees();
 void deleteEmployee(Long id);
}