package com.itch.tw.tutorias.serviceImpl;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.Reader;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.apache.commons.csv.CSVFormat;
import org.apache.commons.csv.CSVParser;
import org.apache.commons.csv.CSVRecord;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.itch.tw.tutorias.dto.ImportReportDto;
import com.itch.tw.tutorias.entity.Alumno;
import com.itch.tw.tutorias.entity.RowError;
import com.itch.tw.tutorias.entity.Sexo;
import com.itch.tw.tutorias.repository.AlumnoRepository;
import com.itch.tw.tutorias.repository.CarreraRepository;

@Service
public class AlumnoImportService {

    private final Logger log = LoggerFactory.getLogger(AlumnoImportService.class);

    private final AlumnoRepository alumnoRepository;
    private final CarreraRepository carreraRepository;

    // Constructor para inyección de dependencias (necesario si los campos son final)
    public AlumnoImportService(AlumnoRepository alumnoRepository, CarreraRepository carreraRepository) {
        this.alumnoRepository = alumnoRepository;
        this.carreraRepository = carreraRepository;
    }

    public ImportReportDto importCsv(MultipartFile file) {
        List<Alumno> toSave = new ArrayList<>();
        List<RowError> errors = new ArrayList<>();

        if (file == null || file.isEmpty()) {
            errors.add(new RowError(-1, "Archivo vacío o nulo"));
            return new ImportReportDto(0, errors.size(), errors);
        }

        try (Reader reader = new BufferedReader(new InputStreamReader(file.getInputStream(), StandardCharsets.UTF_8));
             CSVParser parser = CSVFormat.DEFAULT
                     .withFirstRecordAsHeader()
                     .withIgnoreSurroundingSpaces()
                     .parse(reader)) {

            Map<String, Integer> headerMap = parser.getHeaderMap();
            // Verifica columnas esperadas (opcional, para dar mensaje claro)
            String[] required = {"numeroControl", "nombreAlumno", "apellidosAlumno", "email", "semestre", "idCarrera", "sexo"};
            for (String h : required) {
                if (!headerMap.containsKey(h)) {
                    log.warn("CSV header no contiene columna esperada: {}", h);
                    // no retornamos inmediatamente; podemos decidir si es fatal
                }
            }

            for (CSVRecord record : parser) {
                long rowNum = record.getRecordNumber();
                try {
                    // Usa record.get(...) pero captura IllegalArgumentException si falta columna
                    String numeroControl = record.isMapped("numeroControl") ? record.get("numeroControl") : null;
                    String nombre = record.isMapped("nombreAlumno") ? record.get("nombreAlumno") : null;
                    String apellidos = record.isMapped("apellidosAlumno") ? record.get("apellidosAlumno") : null;
                    String email = record.isMapped("email") ? record.get("email") : null;
                    String semestreStr = record.isMapped("semestre") ? record.get("semestre") : null;
                    String idCarreraStr = record.isMapped("idCarrera") ? record.get("idCarrera") : null;
                    String sexo = record.isMapped("sexo") ? record.get("sexo") : null;

                    // Validaciones básicas
                    if (numeroControl == null || numeroControl.isBlank())
                        throw new IllegalArgumentException("numeroControl requerido (fila " + rowNum + ")");
                    if (email == null || !email.matches("^\\S+@\\S+\\.\\S+$"))
                        throw new IllegalArgumentException("email inválido (fila " + rowNum + ")");

                    Integer semestre = (semestreStr == null || semestreStr.isBlank()) ? null : Integer.parseInt(semestreStr.trim());
                    Long idCarrera = (idCarreraStr == null || idCarreraStr.isBlank()) ? null : Long.parseLong(idCarreraStr.trim());

                    if (idCarrera != null && !carreraRepository.existsById(idCarrera)) {
                        throw new IllegalArgumentException("Carrera no encontrada id=" + idCarrera + " (fila " + rowNum + ")");
                    }

                    Alumno a = new Alumno();
                    a.setNumeroControl(numeroControl.trim());
                    a.setNombreAlumno(nombre != null ? nombre.trim() : null);
                    a.setApellidosAlumno(apellidos != null ? apellidos.trim() : null);
                    a.setEmail(email.trim());
                 // semestre (si usas Integer en la entidad)
                    if (semestre != null) {
                        a.setSemestre(semestre);
                    } else {
                        // opcional: dejar null o setear un valor por defecto
                        a.setSemestre(0); // o no hacer nada si cambias a Integer
                    }

                    // carrera: buscar la entidad gestionada y setearla
                    if (idCarrera != null) {
                        carreraRepository.findById(idCarrera)
                            .ifPresentOrElse(a::setCarrera,
                                () -> { throw new IllegalArgumentException("Carrera no encontrada id=" + idCarrera + " (fila " + rowNum + ")"); }
                            );
                    }

                    // sexo: mantener tu parseo (ya lo capturas en el catch)
                    a.setSexo(sexo != null ? Sexo.valueOf(sexo.trim().toUpperCase()) : null);
                    


                    toSave.add(a);
                } catch (NumberFormatException nfe) {
                    errors.add(new RowError((int) rowNum, "Formato numérico inválido: " + nfe.getMessage()));
                } catch (IllegalArgumentException iae) {
                    errors.add(new RowError((int) rowNum, iae.getMessage()));
                } catch (Exception exRow) {
                    errors.add(new RowError((int) rowNum, "Error procesando fila: " + exRow.getMessage()));
                }
            }

        } catch (IOException e) {
            throw new RuntimeException("Error leyendo CSV", e);
        }

        // Dedupe / unique checks (ej. número de control duplicado en DB)
        if (!toSave.isEmpty()) {
            List<String> numeros = toSave.stream().map(Alumno::getNumeroControl).collect(Collectors.toList());
            List<String> exist = alumnoRepository.findByNumeroControlIn(numeros)
                    .stream().map(Alumno::getNumeroControl).collect(Collectors.toList());
            for (String n : exist) {
                errors.add(new RowError(-1, "Ya existe alumno con numeroControl=" + n));
                // Opcional: eliminar de toSave o marcar para update
            }
        }

        // Persistir en batch si no hay errores críticos (ajusta política si quieres persistir parcialmente)
        int saved = 0;
        if (!toSave.isEmpty()) {
            final int CHUNK = 500;
            for (int i = 0; i < toSave.size(); i += CHUNK) {
                int end = Math.min(i + CHUNK, toSave.size());
                List<Alumno> chunk = toSave.subList(i, end);
                List<Alumno> savedChunk = alumnoRepository.saveAll(chunk);
                // Si usas JpaRepository with flush:
                try {
                    alumnoRepository.flush();
                } catch (UnsupportedOperationException uoe) {
                    // flush no está disponible en algunos repos; ignora si no aplica
                }
                saved += savedChunk.size();
            }
        }

        return new ImportReportDto(saved, errors.size(), errors);
    }
}