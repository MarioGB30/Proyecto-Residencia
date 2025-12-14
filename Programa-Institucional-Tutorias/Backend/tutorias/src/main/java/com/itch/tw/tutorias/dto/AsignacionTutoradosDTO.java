package com.itch.tw.tutorias.dto;

import java.util.List;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AsignacionTutoradosDTO {
    private Long tutorId;
    private List<Long> alumnosIds;
}
