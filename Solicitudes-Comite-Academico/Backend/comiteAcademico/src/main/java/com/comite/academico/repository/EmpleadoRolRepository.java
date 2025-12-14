package com.comite.academico.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.comite.academico.entity.Empleado;
import com.comite.academico.entity.EmpleadoRol;
import com.comite.academico.entity.Rol;

@Repository
public interface EmpleadoRolRepository extends JpaRepository<EmpleadoRol, Long> {
	List<EmpleadoRol> findByEmpleado_IdEmpleado(Long idEmpleado);
    List<EmpleadoRol> findByRol_IdRol(Long idRol);

    Optional<EmpleadoRol> findByEmpleadoAndRol(Empleado empleado, Rol rol);
    
    
    
    
    
    /*
 // ----- Métodos derivados por propiedades (sin @Query) -----
    // Estos usan traversal de propiedades: empleado.idEmpleado y rol.idRol
    List<EmpleadoRol> findByEmpleado_IdEmpleado(Long idEmpleado);
    List<EmpleadoRol> findByRol_IdRol(Long idRol);

    Optional<EmpleadoRol> findByEmpleadoAndRol(Empleado empleado, Rol rol);
*/
    // ----- Métodos con nombres compatibles con tu ServiceImpl -----
    // Si prefieres usar exactamente los nombres que ya llamas en el service:

    @Query("SELECT er FROM EmpleadoRol er WHERE er.empleado.idEmpleado = :empleadoId")
    List<EmpleadoRol> findByEmpleadoId(@Param("empleadoId") Long empleadoId);

    @Query("SELECT er FROM EmpleadoRol er WHERE er.rol.idRol = :rolId")
    List<EmpleadoRol> findByRolId(@Param("rolId") Long rolId);

    @Query("SELECT er FROM EmpleadoRol er WHERE er.empleado.idEmpleado = :empleadoId AND er.rol.idRol = :rolId")
    Optional<EmpleadoRol> findByEmpleadoIdAndRolId(@Param("empleadoId") Long empleadoId, @Param("rolId") Long rolId);
}
