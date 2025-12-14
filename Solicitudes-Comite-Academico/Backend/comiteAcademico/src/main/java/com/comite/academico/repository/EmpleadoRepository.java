package com.comite.academico.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.comite.academico.entity.Empleado;

public interface EmpleadoRepository extends JpaRepository<Empleado, Long> {
	Empleado findByClaveEmpleado(String claveEmpleado);
	
	@Query("SELECT DISTINCT e FROM Empleado e LEFT JOIN FETCH e.empleadoPuestosC epc LEFT JOIN FETCH epc.puestoComite")
    List<Empleado> findAllWithPuestos();

    @Query("SELECT e FROM Empleado e LEFT JOIN FETCH e.empleadoPuestosC epc LEFT JOIN FETCH epc.puestoComite WHERE e.idEmpleado = :id")
    Optional<Empleado> findByIdWithPuestos(@Param("id") Long id);
    
    @Query("""
    	    SELECT DISTINCT e 
    	    FROM Empleado e
    	    LEFT JOIN FETCH e.empleadoPuestosC epc 
    	    LEFT JOIN FETCH epc.puestoComite
    	    LEFT JOIN FETCH e.empleadoRoles er
    	    LEFT JOIN FETCH er.rol
    	    """)
    	List<Empleado> findAllWithPuestosAndRoles();

    	@Query("""
    	    SELECT e 
    	    FROM Empleado e
    	    LEFT JOIN FETCH e.empleadoPuestosC epc 
    	    LEFT JOIN FETCH epc.puestoComite
    	    LEFT JOIN FETCH e.empleadoRoles er
    	    LEFT JOIN FETCH er.rol
    	    WHERE e.idEmpleado = :id
    	    """)
    	Optional<Empleado> findByIdWithPuestosAndRoles(@Param("id") Long id);
    	
    	@Query("""
    		    SELECT e
    		    FROM Empleado e
    		    JOIN e.empleadoPuestosC epc
    		    JOIN epc.puestoComite pc
    		    WHERE LOWER(pc.nombre) = LOWER(:puesto)
    		    """)
    		Optional<Empleado> findByPuesto(@Param("puesto") String puesto);


}
