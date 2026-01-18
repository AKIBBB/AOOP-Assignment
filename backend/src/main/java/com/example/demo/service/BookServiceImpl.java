package com.example.demo.service;

import com.example.demo.dto.BookPatchDto;
import com.example.demo.dto.BookRequestDto;
import com.example.demo.dto.BookResponseDto;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.mapper.BookMapper;
import com.example.demo.model.Book;
import com.example.demo.repository.BookRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class BookServiceImpl implements BookService {

  private final BookRepository repo;

  public BookServiceImpl(BookRepository repo) {
    this.repo = repo;
  }

  @Override
  @Transactional(readOnly = true)
  public List<BookResponseDto> getAll() {
    return repo.findAll().stream().map(BookMapper::toResponse).toList();
  }

  @Override
  @Transactional(readOnly = true)
  public BookResponseDto getById(Long id) {
    Book book = repo.findById(id)
      .orElseThrow(() -> new ResourceNotFoundException("Book not found with id " + id));
    return BookMapper.toResponse(book);
  }

  @Override
  public BookResponseDto create(BookRequestDto dto) {
    Book book = BookMapper.toEntity(dto);
    Book saved = repo.save(book);
    return BookMapper.toResponse(saved);
  }

  @Override
  public BookResponseDto updatePut(Long id, BookRequestDto dto) {
    Book existing = repo.findById(id)
      .orElseThrow(() -> new ResourceNotFoundException("Book not found with id " + id));

    existing.setTitle(dto.getTitle());
    existing.setAuthor(dto.getAuthor());
    existing.setYear(dto.getYear());
    existing.setPrice(dto.getPrice());

    return BookMapper.toResponse(repo.save(existing));
  }

  @Override
  public BookResponseDto updatePatch(Long id, BookPatchDto dto) {
    Book existing = repo.findById(id)
      .orElseThrow(() -> new ResourceNotFoundException("Book not found with id " + id));

    BookMapper.applyPatch(existing, dto);

    return BookMapper.toResponse(repo.save(existing));
  }

  @Override
  public void delete(Long id) {
    if (!repo.existsById(id)) {
      throw new ResourceNotFoundException("Book not found with id " + id);
    }
    repo.deleteById(id);
  }
}
