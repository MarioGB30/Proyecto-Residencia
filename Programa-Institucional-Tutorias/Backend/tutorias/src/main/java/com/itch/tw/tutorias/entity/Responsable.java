package com.itch.tw.tutorias.entity;

import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name="responsable")
public class Responsable {
    
    @Id 
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long idResponsable;
    
    @Column(name="nombreResponsable")
    private String nombreResponsable;
    
    @ManyToOne
    @JoinColumn(name = "idCargo")
    private Cargo cargo;

    @OneToMany(mappedBy = "responsable", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ActividadResponsable> actividadResponsables = new ArrayList<>();


    // Constructor para referencias por ID
    public Responsable(Long idResponsable) {
        this.idResponsable = idResponsable;
    }
}

/*
package com.itch.tw.tutorias.entity;

import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter

@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name="responsable")
public class Responsable {
	
	@Id 
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	private Long idResponsable;
	
	
	@Column(name="nombreResponsable")
	private String nombreResponsable;
	
	
	@ManyToOne
	@JoinColumn(name = "idCargo")
	private Cargo cargo;

	
	public Responsable(Long idResponsable) {
	    this.idResponsable = idResponsable;
	}

	
}
*/
