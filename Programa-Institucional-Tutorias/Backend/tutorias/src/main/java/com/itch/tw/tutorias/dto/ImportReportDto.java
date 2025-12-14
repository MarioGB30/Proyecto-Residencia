package com.itch.tw.tutorias.dto;

import java.util.List;

import com.itch.tw.tutorias.entity.RowError;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter

@NoArgsConstructor
@AllArgsConstructor
public class ImportReportDto {
    private int importedCount;
    private int failedCount;
    private List<RowError> errors;
    // constructor, getters, setters
}