package com.comite.academico.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.comite.academico.entity.ManualLineamientos;

public interface ManualLineamientosRepository extends JpaRepository<ManualLineamientos, Long> {
	
	List<ManualLineamientos> findBySubCapitulo(String subCapitulo);
    List<ManualLineamientos> findByCategoriaLineamiento_Id(Long categoriaId);
    boolean existsBySubCapituloAndDescripcion(String subCapitulo, String descripcion);

}
