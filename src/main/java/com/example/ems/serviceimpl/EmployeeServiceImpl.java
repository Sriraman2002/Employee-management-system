package com.example.ems.serviceimpl;
import java.util.List;
import org.springframework.stereotype.Service;
import com.example.ems.entity.Employee;
import com.example.ems.repository.EmployeeRepository;
import com.example.ems.service.EmployeeService;

@Service
public class EmployeeServiceImpl implements EmployeeService {
 private final EmployeeRepository repo;
 public EmployeeServiceImpl(EmployeeRepository repo){this.repo=repo;}
 public Employee saveEmployee(Employee e){return repo.save(e);}
 public List<Employee> getAllEmployees(){return repo.findAll();}
 public void deleteEmployee(Long id){repo.deleteById(id);}
}