package com.itch.tw.tutorias.dto;

import com.itch.tw.tutorias.entity.Alumno;
import com.itch.tw.tutorias.entity.Maestro;
import lombok.*;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class TutorTutoradoDto {
    private Long idTutoria;
    private Maestro maestro;
    private Alumno alumno;
}
