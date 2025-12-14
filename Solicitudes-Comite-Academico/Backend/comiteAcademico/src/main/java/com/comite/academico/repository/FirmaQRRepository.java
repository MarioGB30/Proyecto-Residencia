package com.comite.academico.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.comite.academico.entity.FirmaQR;

public interface FirmaQRRepository extends JpaRepository<FirmaQR, Long> {
	Optional<FirmaQR> findByRutaFirma(String rutaFirma);
    Optional<FirmaQR> findByEmpleado_IdEmpleado(Long idEmpleado);
}
