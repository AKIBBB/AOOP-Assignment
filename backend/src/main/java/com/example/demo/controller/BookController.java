package com.example.demo.controller;

import com.example.demo.dto.BookPatchDto;
import com.example.demo.dto.BookRequestDto;
import com.example.demo.dto.BookResponseDto;
import com.example.demo.service.BookService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/books")
@CrossOrigin(origins = {"http://localhost:5173", "http://127.0.0.1:5173"})
public class BookController {

  private final BookService service;

  public BookController(BookService service) {
    this.service = service;
  }

  @GetMapping
  public List<BookResponseDto> getAll() {
    return service.getAll();
  }

  @GetMapping("/{id}")
  public BookResponseDto getOne(@PathVariable Long id) {
    return service.getById(id);
  }

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public BookResponseDto create(@Valid @RequestBody BookRequestDto dto) {
    return service.create(dto);
  }

  @PutMapping("/{id}")
  public BookResponseDto putUpdate(@PathVariable Long id, @Valid @RequestBody BookRequestDto dto) {
    return service.updatePut(id, dto);
  }

  @PatchMapping("/{id}")
  public BookResponseDto patchUpdate(@PathVariable Long id, @Valid @RequestBody BookPatchDto dto) {
    return service.updatePatch(id, dto);
  }

  @DeleteMapping("/{id}")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void delete(@PathVariable Long id) {
    service.delete(id);
  }
}
