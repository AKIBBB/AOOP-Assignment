package com.example.demo.mapper;

import com.example.demo.dto.BookPatchDto;
import com.example.demo.dto.BookRequestDto;
import com.example.demo.dto.BookResponseDto;
import com.example.demo.model.Book;

public class BookMapper {

  private BookMapper() {}

  public static Book toEntity(BookRequestDto dto) {
    Book b = new Book();
    b.setTitle(dto.getTitle());
    b.setAuthor(dto.getAuthor());
    b.setYear(dto.getYear());
    b.setPrice(dto.getPrice());
    return b;
  }

  public static void applyPatch(Book book, BookPatchDto patch) {
    if (patch.getTitle() != null) book.setTitle(patch.getTitle());
    if (patch.getAuthor() != null) book.setAuthor(patch.getAuthor());
    if (patch.getYear() != null) book.setYear(patch.getYear());
    if (patch.getPrice() != null) book.setPrice(patch.getPrice());
  }

  public static BookResponseDto toResponse(Book book) {
    return new BookResponseDto(
      book.getId(),
      book.getTitle(),
      book.getAuthor(),
      book.getYear(),
      book.getPrice(),
      book.getCreatedAt()
    );
  }
}
