package com.example.demo.model;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "books")
public class Book {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(nullable = false)
  private String title;

  @Column(nullable = false)
  private String author;

  // ✅ IMPORTANT: avoid reserved keyword "year"
  @Column(name = "publish_year", nullable = false)
  private Integer year;

  @Column(nullable = false)
  private Double price;

  @Column(name = "created_at", nullable = false, updatable = false)
  private Instant createdAt = Instant.now();

  public Book() {}

  public Book(String title, String author, Integer year, Double price) {
    this.title = title;
    this.author = author;
    this.year = year;
    this.price = price;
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
}
