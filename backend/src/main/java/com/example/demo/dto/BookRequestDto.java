package com.example.demo.dto;

import jakarta.validation.constraints.*;

public class BookRequestDto {

  @NotBlank(message = "title is required")
  private String title;

  @NotBlank(message = "author is required")
  private String author;

  @NotNull(message = "year is required")
  @Min(value = 1000, message = "year must be >= 1000")
  @Max(value = 3000, message = "year must be <= 3000")
  private Integer year;

  @NotNull(message = "price is required")
  @Positive(message = "price must be positive")
  private Double price;

  public BookRequestDto() {}

  public String getTitle() { return title; }
  public void setTitle(String title) { this.title = title; }

  public String getAuthor() { return author; }
  public void setAuthor(String author) { this.author = author; }

  public Integer getYear() { return year; }
  public void setYear(Integer year) { this.year = year; }

  public Double getPrice() { return price; }
  public void setPrice(Double price) { this.price = price; }
}
