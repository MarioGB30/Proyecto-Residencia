package com.comite.academico.entity;

import jakarta.persistence.*;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "empleado_puestoComite")

public class EmpleadoPuestoComite {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "empleado_id", referencedColumnName = "id", nullable = false)
    private Empleado empleado;

    @ManyToOne
    @JoinColumn(name = "puesto_id", referencedColumnName = "id", nullable = false)
    private PuestoComite puestoComite;
}


