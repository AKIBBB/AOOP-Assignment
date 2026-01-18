package com.example.demo.service;

import com.example.demo.dto.BookPatchDto;
import com.example.demo.dto.BookRequestDto;
import com.example.demo.dto.BookResponseDto;

import java.util.List;

public interface BookService {
  List<BookResponseDto> getAll();
  BookResponseDto getById(Long id);
  BookResponseDto create(BookRequestDto dto);
  BookResponseDto updatePut(Long id, BookRequestDto dto);
  BookResponseDto updatePatch(Long id, BookPatchDto dto);
  void delete(Long id);
}
