package com.example.demo.dto;

import java.time.Instant;

public class BookResponseDto {

  private Long id;
  private String title;
  private String author;
  private Integer year;
  private Double price;
  private Instant createdAt;

  public BookResponseDto() {}

  public BookResponseDto(Long id, String title, String author, Integer year, Double price, Instant createdAt) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.year = year;
    this.price = price;
    this.createdAt = createdAt;
  }

  public Long getId() { return id; }
  public void setId(Long id) { this.id = id; }

  public String getTitle() { return title; }
  public void setTitle(String title) { this.title = title; }

  public String getAuthor() { return author; }
  public void setAuthor(String author) { this.author = author; }

  public Integer getYear() { return year; }
  public void setYear(Integer year) { this.year = year; }

  public Double getPrice() { return price; }
  public void setPrice(Double price) { this.price = price; }

  public Instant getCreatedAt() { return createdAt; }
  public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
}
