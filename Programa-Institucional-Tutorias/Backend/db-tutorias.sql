-- MySQL dump 10.13  Distrib 8.0.41, for Win64 (x86_64)
--
-- Host: localhost    Database: tutorias
-- ------------------------------------------------------
-- Server version	9.2.0

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `actividad`
--

DROP TABLE IF EXISTS `actividad`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `actividad` (
  `id_actividad` bigint NOT NULL AUTO_INCREMENT,
  `descripcion_actividad` varchar(255) DEFAULT NULL,
  `nombre_actividad` varchar(255) DEFAULT NULL,
  `numero_semana` int NOT NULL,
  `fecha` date DEFAULT NULL,
  PRIMARY KEY (`id_actividad`)
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `actividad`
--

LOCK TABLES `actividad` WRITE;
/*!40000 ALTER TABLE `actividad` DISABLE KEYS */;
INSERT INTO `actividad` VALUES (1,'Se aplica encuesta para detectar necesidades','APLICACIÓN DEL FORMATO DETECCIÓN DE NECESIDADES',1,'2025-05-06'),(2,'Se entrega formato de anexo','ENTREGA DE ANEXO 15',2,'2025-05-13'),(3,'Se entregan carnets como comprobantes','ENTREGA DE CARNETS',3,'2025-05-20'),(4,'Taller/Asesoría academica','Actividad académica',4,'2025-05-27'),(5,'Descripción de la actividad ACTUALIZADA','TUTORÍA GRUPAL',5,'2025-06-03'),(7,'AAAAAAAAAA','PRUEBAAA',6,'2025-06-10'),(8,'BBBBBBBBBBBBBBB','PRUEBA 2',7,'2025-06-17'),(11,'Se hablará con los casos especiales','Tutoría sobre casos especiales',7,'2025-10-31'),(12,'Se tratarán casos especiales','Tutoría sobre casos especiales',9,'2025-10-31'),(13,'Se fomentará la formación ética especialmente.','Taller de Formación Cívica y Ética',10,'2025-11-30'),(14,'hhgjhgjhgjh','Platica del Dep. de Desarrollo Academico',14,'2025-12-06'),(15,'Platica sencilla de Psicología','Platica Psicológica para evaluación',15,'2025-12-08'),(17,'ggkkjotydersuetkjtfkhg','PRUEBITA',20,'2025-12-09'),(20,'eretreytrutruytutuy','PRUEBA MIL',21,'2025-12-31');
/*!40000 ALTER TABLE `actividad` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `actividad_alumno`
--

DROP TABLE IF EXISTS `actividad_alumno`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `actividad_alumno` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `alumno_id` bigint NOT NULL,
  `actividad_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FKfcvd5tlobmsd4hr2hdpx9kayp` (`actividad_id`),
  CONSTRAINT `FKfcvd5tlobmsd4hr2hdpx9kayp` FOREIGN KEY (`actividad_id`) REFERENCES `actividad` (`id_actividad`)
) ENGINE=InnoDB AUTO_INCREMENT=28 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `actividad_alumno`
--

LOCK TABLES `actividad_alumno` WRITE;
/*!40000 ALTER TABLE `actividad_alumno` DISABLE KEYS */;
INSERT INTO `actividad_alumno` VALUES (2,1,2),(3,2,2),(5,2,1),(6,3,1),(7,1,3),(8,11,1),(12,12,1),(15,6,7),(16,8,7),(18,2,5),(19,4,5),(20,1,1),(21,5,1),(22,2,11),(23,6,11),(24,3,11),(25,1,11),(26,4,11),(27,5,11);
/*!40000 ALTER TABLE `actividad_alumno` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `actividad_evidencia`
--

DROP TABLE IF EXISTS `actividad_evidencia`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `actividad_evidencia` (
  `id_actividad` bigint NOT NULL,
  `id_evidencia` bigint NOT NULL,
  PRIMARY KEY (`id_actividad`,`id_evidencia`),
  KEY `FKdl0qtts9rw5yv2m8mnq52qutk` (`id_evidencia`),
  CONSTRAINT `FKdl0qtts9rw5yv2m8mnq52qutk` FOREIGN KEY (`id_evidencia`) REFERENCES `evidencia` (`id_evidencia`),
  CONSTRAINT `FKj4i9pjhcqd5h6whg5b7fd4syh` FOREIGN KEY (`id_actividad`) REFERENCES `actividad` (`id_actividad`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `actividad_evidencia`
--

LOCK TABLES `actividad_evidencia` WRITE;
/*!40000 ALTER TABLE `actividad_evidencia` DISABLE KEYS */;
INSERT INTO `actividad_evidencia` VALUES (1,1),(2,1),(3,1),(5,1),(7,1),(11,1),(12,1),(15,1),(17,1),(1,4),(2,4),(3,4),(7,4),(11,4),(12,4),(17,4),(1,5),(2,5),(15,5),(2,6),(5,6),(12,6),(13,6),(20,6),(2,7),(13,7),(20,7);
/*!40000 ALTER TABLE `actividad_evidencia` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `actividad_material`
--

DROP TABLE IF EXISTS `actividad_material`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `actividad_material` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `id_actividad` bigint NOT NULL,
  `id_material` bigint NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FKjjf3o3p6329d60tg799jv1jfp` (`id_actividad`),
  KEY `FKlv0w1dxpdsjv82lti11j5bcby` (`id_material`),
  CONSTRAINT `FKjjf3o3p6329d60tg799jv1jfp` FOREIGN KEY (`id_actividad`) REFERENCES `actividad` (`id_actividad`),
  CONSTRAINT `FKlv0w1dxpdsjv82lti11j5bcby` FOREIGN KEY (`id_material`) REFERENCES `material` (`id_material`)
) ENGINE=InnoDB AUTO_INCREMENT=41 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `actividad_material`
--

LOCK TABLES `actividad_material` WRITE;
/*!40000 ALTER TABLE `actividad_material` DISABLE KEYS */;
INSERT INTO `actividad_material` VALUES (2,2,2),(3,3,3),(4,4,5),(5,5,1),(7,5,2),(18,2,5),(19,7,3),(21,7,5),(23,1,2),(24,1,5),(25,11,3),(26,11,5),(27,12,2),(28,12,1),(29,12,3),(30,12,5),(31,15,3),(32,15,1),(34,17,3),(35,17,1),(37,13,2),(38,13,1),(39,20,2),(40,20,1);
/*!40000 ALTER TABLE `actividad_material` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `actividad_responsable`
--

DROP TABLE IF EXISTS `actividad_responsable`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `actividad_responsable` (
  `id_actividad` bigint NOT NULL,
  `id_responsable` bigint NOT NULL,
  PRIMARY KEY (`id_actividad`,`id_responsable`),
  KEY `FK4cmpbpo7awttm7p81km3ke2eg` (`id_responsable`),
  CONSTRAINT `FK4cmpbpo7awttm7p81km3ke2eg` FOREIGN KEY (`id_responsable`) REFERENCES `responsable` (`id_responsable`),
  CONSTRAINT `FKgthvm4flaprh3y76nk0ar8ygh` FOREIGN KEY (`id_actividad`) REFERENCES `actividad` (`id_actividad`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `actividad_responsable`
--

LOCK TABLES `actividad_responsable` WRITE;
/*!40000 ALTER TABLE `actividad_responsable` DISABLE KEYS */;
INSERT INTO `actividad_responsable` VALUES (1,2),(7,2),(13,2),(15,2),(17,2),(20,2),(1,3),(7,3),(11,3),(15,3),(20,3),(2,4),(13,4),(17,4);
/*!40000 ALTER TABLE `actividad_responsable` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `alumno`
--

DROP TABLE IF EXISTS `alumno`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `alumno` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `apellido_alumno` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `nombre_alumno` varchar(255) DEFAULT NULL,
  `numero_control` varchar(255) DEFAULT NULL,
  `semestre` int DEFAULT NULL,
  `id_carrera` bigint DEFAULT NULL,
  `sexo` enum('FEMENINO','MASCULINO') DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FKda8ptffhxlti3f6s0dmsq8n4j` (`id_carrera`),
  CONSTRAINT `FKda8ptffhxlti3f6s0dmsq8n4j` FOREIGN KEY (`id_carrera`) REFERENCES `carreras` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=40 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `alumno`
--

LOCK TABLES `alumno` WRITE;
/*!40000 ALTER TABLE `alumno` DISABLE KEYS */;
INSERT INTO `alumno` VALUES (1,'Rendón Gutierrez','handergutierrez@gmail.com','Hander','20111111',2,1,'MASCULINO'),(2,'Gutierrez Bibiano','mariom@gmail.com','Mario Manuel','20520359',2,1,'MASCULINO'),(3,'Llanes Pacheco','garaciajesus65@gmail.com','Anthony ','12345678',1,1,'MASCULINO'),(4,'Gutierrez Bibiano','carl@gmail.com','Carlos A.','20520358',2,1,'MASCULINO'),(5,'Parra Espino','jn@gmail.com','Josue Natán','20520335',2,1,'MASCULINO'),(6,'Diego Fajardo','jj_df@gmail.com','Jesus Jose','20520340',2,2,'MASCULINO'),(7,'Vega','esmevega@gmail.com','Esmeralda','21212121',1,2,'FEMENINO'),(8,'Hernandez','yamher@gmail.com','Yamilet','11111112',2,4,'FEMENINO'),(9,'Ramirez','marr_1@gmail.com','Mari','88888888',2,5,'FEMENINO'),(10,'BBBBBBBBBB','mmmm@gmail.com','AAAAAAAAAAAAA','14785236',2,3,'FEMENINO'),(13,'Cruz Sandoval','cesarcs@gmail.com','Cesar','91238765',1,5,'MASCULINO'),(14,'Nery','yari_in@gmail.com','Iris Yaritza ','87623455',2,3,'FEMENINO'),(15,'López Reynoso','hector_r@gmail.com','Hector David','55555555',2,5,'MASCULINO'),(16,'García','andrea1g@gmail.com','Andrea','66666666',1,4,'FEMENINO'),(17,'Vega','josev@gmail.com','Jose Manuel','43434343',1,2,'MASCULINO'),(18,'Vazquez','lizvazquez@gmail.com','Lizbeth','78787878',2,1,'FEMENINO'),(19,'VILLA CUEVAS','lilysvilla@gmail.com','AMARILLYS','98989898',2,5,'FEMENINO'),(30,'Ramírez López','carlos.ramirez@example.com','Carlos Eduardo','20520350',2,1,'MASCULINO'),(31,'González Pérez','maria.gonzalez@example.com','María Fernanda','20520351',1,4,'FEMENINO'),(32,'Hernández Ruiz','jose.hernandez@example.com','José Antonio','20520352',2,2,'MASCULINO'),(33,'Martínez Vega','ana.martinez@example.com','Ana Sofía','20520353',1,5,'FEMENINO'),(34,'Torres Camacho','miguel.torres@example.com','Miguel Ángel','20520354',2,1,'MASCULINO'),(35,'Luna Castillo','valeria.luna@example.com','Valeria','20520355',1,3,'FEMENINO'),(36,'Sánchez Mora','luis.sanchez@example.com','Luis Alberto','20520356',2,2,'MASCULINO'),(37,'Peña Duarte','diana.pena@example.com','Diana Paola','20520357',1,5,'FEMENINO'),(38,'Reyes Vargas','hector.reyes@example.com','Héctor Daniel','20520348',2,4,'MASCULINO'),(39,'Flores Medina','andrea.flores@example.com','Andrea','20520349',1,1,'FEMENINO');
/*!40000 ALTER TABLE `alumno` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `aula_horario`
--

DROP TABLE IF EXISTS `aula_horario`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `aula_horario` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `dia_semana` enum('FRIDAY','MONDAY','SATURDAY','SUNDAY','THURSDAY','TUESDAY','WEDNESDAY') DEFAULT NULL,
  `disponible` bit(1) DEFAULT NULL,
  `hora_fin` time(6) DEFAULT NULL,
  `hora_inicio` time(6) DEFAULT NULL,
  `nombre_aula` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `aula_horario`
--

LOCK TABLES `aula_horario` WRITE;
/*!40000 ALTER TABLE `aula_horario` DISABLE KEYS */;
INSERT INTO `aula_horario` VALUES (1,'MONDAY',_binary '\0','11:00:00.000000','09:00:00.000000','Aula 301'),(2,'WEDNESDAY',_binary '\0','10:00:00.000000','08:00:00.000000','Aula 302'),(3,'THURSDAY',_binary '\0','09:00:00.000000','08:00:00.000000','Aula 303'),(4,'MONDAY',_binary '\0','09:00:00.000000','08:00:00.000000','Aula 304'),(5,'TUESDAY',_binary '','08:00:00.000000','07:00:00.000000','Aula 301'),(7,'TUESDAY',_binary '','10:00:00.000000','09:00:00.000000','Aula 301');
/*!40000 ALTER TABLE `aula_horario` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cargo`
--

DROP TABLE IF EXISTS `cargo`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cargo` (
  `id_cargo` bigint NOT NULL AUTO_INCREMENT,
  `descripcion_cargo` varchar(255) DEFAULT NULL,
  `nombre_cargo` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id_cargo`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cargo`
--

LOCK TABLES `cargo` WRITE;
/*!40000 ALTER TABLE `cargo` DISABLE KEYS */;
INSERT INTO `cargo` VALUES (1,'Responsable de los tutores','Jefe de Tutorias'),(2,'Encargado de tutorar a los tutorados','Tutor');
/*!40000 ALTER TABLE `cargo` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `carrera_actividad`
--

DROP TABLE IF EXISTS `carrera_actividad`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `carrera_actividad` (
  `id_carrera_actividad` bigint NOT NULL AUTO_INCREMENT,
  `id_actividad` bigint NOT NULL,
  `id_carrera` bigint NOT NULL,
  PRIMARY KEY (`id_carrera_actividad`),
  KEY `FK5kjd61ke7ow9pl81ed96ds2dh` (`id_actividad`),
  KEY `FKcr5ir1eav374eqgp7mqlk92gh` (`id_carrera`),
  CONSTRAINT `FK5kjd61ke7ow9pl81ed96ds2dh` FOREIGN KEY (`id_actividad`) REFERENCES `actividad` (`id_actividad`),
  CONSTRAINT `FKcr5ir1eav374eqgp7mqlk92gh` FOREIGN KEY (`id_carrera`) REFERENCES `carreras` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=149 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `carrera_actividad`
--

LOCK TABLES `carrera_actividad` WRITE;
/*!40000 ALTER TABLE `carrera_actividad` DISABLE KEYS */;
INSERT INTO `carrera_actividad` VALUES (1,1,1),(3,3,1),(4,4,2),(5,5,2),(6,7,2),(8,3,2),(10,11,4),(11,12,5),(12,13,1),(13,13,2),(14,13,3),(15,13,4),(16,13,5),(17,14,1),(18,14,2),(19,14,3),(20,14,4),(78,14,1),(79,14,3),(125,15,1),(126,15,3),(127,15,5),(128,15,4),(129,15,2),(133,2,1),(134,17,1),(135,17,2),(136,17,3),(137,17,4),(138,17,5),(146,20,5),(147,20,4),(148,8,3);
/*!40000 ALTER TABLE `carrera_actividad` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `carreras`
--

DROP TABLE IF EXISTS `carreras`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `carreras` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `abreviatura` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK26lyngkrhv906vv5b6gklx7rj` (`nombre`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `carreras`
--

LOCK TABLES `carreras` WRITE;
/*!40000 ALTER TABLE `carreras` DISABLE KEYS */;
INSERT INTO `carreras` VALUES (1,'Ingeniería en Sistemas Computacionales','I.S.C.'),(2,'Ingeniería Informatica','INF.'),(3,'Ingeniería Civil','I.CV'),(4,'Contabilidad','L.C.P.'),(5,'Ingeniería en Gestión Empresarial','I.G.E.');
/*!40000 ALTER TABLE `carreras` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `detalle_asistencia`
--

DROP TABLE IF EXISTS `detalle_asistencia`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `detalle_asistencia` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `asistencia` bit(1) DEFAULT NULL,
  `id_lista_asistencia` bigint DEFAULT NULL,
  `id_tutorado` bigint DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FKjalriiqbeh5x296ksu6p91a34` (`id_lista_asistencia`),
  KEY `FKrsbrbspx3s7msij899bv2ednx` (`id_tutorado`),
  CONSTRAINT `FKjalriiqbeh5x296ksu6p91a34` FOREIGN KEY (`id_lista_asistencia`) REFERENCES `lista_asistencia` (`id_lista_asistencia`),
  CONSTRAINT `FKrsbrbspx3s7msij899bv2ednx` FOREIGN KEY (`id_tutorado`) REFERENCES `alumno` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=240 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `detalle_asistencia`
--

LOCK TABLES `detalle_asistencia` WRITE;
/*!40000 ALTER TABLE `detalle_asistencia` DISABLE KEYS */;
INSERT INTO `detalle_asistencia` VALUES (175,_binary '',69,2),(176,_binary '',69,1),(177,_binary '\0',69,3),(178,_binary '\0',69,4),(179,_binary '',69,10),(180,_binary '',69,13),(183,_binary '\0',71,2),(184,_binary '\0',71,1),(185,_binary '\0',71,3),(186,_binary '\0',71,4),(187,_binary '\0',71,10),(188,_binary '\0',71,13),(189,_binary '\0',72,2),(190,_binary '\0',72,1),(191,_binary '\0',72,3),(192,_binary '\0',72,4),(193,_binary '\0',72,10),(194,_binary '\0',72,13),(195,_binary '\0',73,2),(196,_binary '\0',73,1),(197,_binary '\0',73,3),(198,_binary '\0',73,4),(199,_binary '\0',73,10),(200,_binary '\0',73,13),(201,_binary '\0',74,2),(202,_binary '\0',74,1),(203,_binary '\0',74,3),(204,_binary '\0',74,4),(205,_binary '\0',74,10),(206,_binary '\0',74,13),(207,_binary '\0',75,2),(208,_binary '\0',75,1),(209,_binary '\0',75,3),(210,_binary '\0',75,4),(211,_binary '\0',75,10),(212,_binary '\0',75,13),(213,_binary '',76,15),(214,_binary '',76,9),(221,_binary '',78,5),(222,_binary '',78,6),(235,_binary '',81,5),(236,_binary '',81,6),(237,_binary '',81,30),(238,_binary '',81,34),(239,_binary '',81,39);
/*!40000 ALTER TABLE `detalle_asistencia` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `empleados`
--

DROP TABLE IF EXISTS `empleados`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `empleados` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `clave_empleado` varchar(8) NOT NULL,
  `nombre_completo` varchar(150) NOT NULL,
  `celular` varchar(10) DEFAULT NULL,
  `id_puesto` bigint NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK5jx8qrcl7vcai70rvphql59v5` (`clave_empleado`),
  KEY `FKo4xoq0jejxxqm32fhbp0g0fdd` (`id_puesto`),
  CONSTRAINT `FKo4xoq0jejxxqm32fhbp0g0fdd` FOREIGN KEY (`id_puesto`) REFERENCES `puestos` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `empleados`
--

LOCK TABLES `empleados` WRITE;
/*!40000 ALTER TABLE `empleados` DISABLE KEYS */;
INSERT INTO `empleados` VALUES (1,'EMP0001','MARGARITA ALCOCER SOLACHE','7471234567',1),(2,'EMP0002','SERGIO RICARDO ZAGAL BARRERA','7331058925',2),(3,'EMP0003','ADRIANA MALDONADO BRAVO','7471123433',3),(4,'EMP0004','ARQUITECTA SUSANA','7451112110',4);
/*!40000 ALTER TABLE `empleados` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `especialidad`
--

DROP TABLE IF EXISTS `especialidad`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `especialidad` (
  `id_especialidad` bigint NOT NULL AUTO_INCREMENT,
  `descripcion` varchar(255) DEFAULT NULL,
  `nombre_especialidad` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id_especialidad`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `especialidad`
--

LOCK TABLES `especialidad` WRITE;
/*!40000 ALTER TABLE `especialidad` DISABLE KEYS */;
INSERT INTO `especialidad` VALUES (1,'Desarrollo y mantenimiento de software22','Ingeniería de Software22'),(2,'Diseño y gestión de redes de comunicación','Redes y Telecomunicaciones'),(3,'Análisis y procesamiento de grandes volúmenes de datos','Ciencia de Datos');
/*!40000 ALTER TABLE `especialidad` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `evidencia`
--

DROP TABLE IF EXISTS `evidencia`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `evidencia` (
  `id_evidencia` bigint NOT NULL AUTO_INCREMENT,
  `descripcion_evidencia` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id_evidencia`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `evidencia`
--

LOCK TABLES `evidencia` WRITE;
/*!40000 ALTER TABLE `evidencia` DISABLE KEYS */;
INSERT INTO `evidencia` VALUES (1,'Lista de Asistencia'),(4,'Evidencia fotográfica durante el evento con sus tutorados'),(5,'Ejercicio del taller'),(6,'Ejercicio del taller 2'),(7,'Ejercicio del taller 3');
/*!40000 ALTER TABLE `evidencia` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `lista_asistencia`
--

DROP TABLE IF EXISTS `lista_asistencia`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `lista_asistencia` (
  `id_lista_asistencia` bigint NOT NULL AUTO_INCREMENT,
  `fecha` date DEFAULT NULL,
  `periodo` varchar(255) DEFAULT NULL,
  `semana` varchar(255) DEFAULT NULL,
  `id_actividad` bigint DEFAULT NULL,
  `id_tutor` bigint DEFAULT NULL,
  `created_at` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `id_semestre_actividad` bigint DEFAULT NULL,
  PRIMARY KEY (`id_lista_asistencia`),
  KEY `FKiae85v18jogkec6f6a4bg6es7` (`id_actividad`),
  KEY `FKjqc0vkokuccakb4xdgx194a20` (`id_tutor`),
  KEY `FKg6lraaqjl980wgwxqgg57a1s` (`id_semestre_actividad`),
  CONSTRAINT `FKg6lraaqjl980wgwxqgg57a1s` FOREIGN KEY (`id_semestre_actividad`) REFERENCES `semestre_actividad` (`id_semestre_actividad`),
  CONSTRAINT `FKiae85v18jogkec6f6a4bg6es7` FOREIGN KEY (`id_actividad`) REFERENCES `actividad` (`id_actividad`),
  CONSTRAINT `FKjqc0vkokuccakb4xdgx194a20` FOREIGN KEY (`id_tutor`) REFERENCES `maestro` (`id_maestro`)
) ENGINE=InnoDB AUTO_INCREMENT=82 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `lista_asistencia`
--

LOCK TABLES `lista_asistencia` WRITE;
/*!40000 ALTER TABLE `lista_asistencia` DISABLE KEYS */;
INSERT INTO `lista_asistencia` VALUES (69,'2025-11-25',NULL,NULL,NULL,1,'2025-11-24 18:07:45.783531',65),(71,'2025-11-25',NULL,NULL,NULL,1,'2025-11-24 18:12:56.315237',54),(72,'2025-11-25',NULL,NULL,NULL,1,'2025-11-24 18:13:05.157410',4),(73,'2025-11-25',NULL,NULL,NULL,1,'2025-11-24 18:13:15.723119',5),(74,'2025-11-25',NULL,NULL,NULL,1,'2025-11-24 18:14:06.668872',56),(75,'2025-11-25',NULL,NULL,NULL,1,'2025-11-24 18:14:26.860147',48),(76,'2025-11-27',NULL,NULL,NULL,15,'2025-11-27 17:53:51.126856',65),(78,'2025-12-06',NULL,NULL,NULL,3,'2025-12-06 16:02:03.380492',65),(81,'2025-12-12',NULL,NULL,NULL,3,'2025-12-12 03:08:36.493318',1);
/*!40000 ALTER TABLE `lista_asistencia` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `maestro`
--

DROP TABLE IF EXISTS `maestro`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `maestro` (
  `id_maestro` bigint NOT NULL AUTO_INCREMENT,
  `clave_maestro` varchar(10) DEFAULT NULL,
  `es_tutor` tinyint(1) DEFAULT NULL,
  `nombre` varchar(255) DEFAULT NULL,
  `id_especialidad` bigint DEFAULT NULL,
  `rfc` varchar(15) DEFAULT NULL,
  `sexo` enum('FEMENINO','MASCULINO') DEFAULT NULL,
  `id_aula_horario` bigint DEFAULT NULL,
  `id_user` bigint DEFAULT NULL,
  PRIMARY KEY (`id_maestro`),
  UNIQUE KEY `UKht69xsujkbjabkub9egi175l8` (`clave_maestro`),
  UNIQUE KEY `UK713cylgp7wwbh01p9hogfvrpt` (`rfc`),
  UNIQUE KEY `UKme15w4ki78u6c6fyryn5mislh` (`id_user`),
  KEY `FKa09ajewvwp7ha7tii5ugs8vdx` (`id_especialidad`),
  KEY `FKknkdkpl0ijp6ujrla9789n6f6` (`id_aula_horario`),
  CONSTRAINT `FKa09ajewvwp7ha7tii5ugs8vdx` FOREIGN KEY (`id_especialidad`) REFERENCES `especialidad` (`id_especialidad`),
  CONSTRAINT `FKivs55x1qa5u8jwaxqasgmtxwp` FOREIGN KEY (`id_user`) REFERENCES `users` (`id`),
  CONSTRAINT `FKknkdkpl0ijp6ujrla9789n6f6` FOREIGN KEY (`id_aula_horario`) REFERENCES `aula_horario` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=27 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `maestro`
--

LOCK TABLES `maestro` WRITE;
/*!40000 ALTER TABLE `maestro` DISABLE KEYS */;
INSERT INTO `maestro` VALUES (1,'FRLD-67',1,'Loredo Fierro Francisco',2,'FILF021020HDA','MASCULINO',1,2),(3,'MMGB-30',1,'MARIO MANUEL GUTIERREZ BIBIANO',3,'GUBM800101XXX','MASCULINO',3,4),(4,'CAGB-03',1,'CARLOS GUTIERREZ BIBIANO',3,'GUBC750202YYY','MASCULINO',2,5),(5,'MZ-0089',1,'Maria Zavala',3,'ZAVM850303ZZZ','FEMENINO',NULL,6),(6,'JJ-2020',1,'Jose Juan Rodriguez Sanchez',1,'ROSJ700404AAA','MASCULINO',NULL,27),(8,'SICEMA-07',1,'SILVIA CEBALLOS MARTINEZ',3,'CEMS4811031W6','FEMENINO',NULL,28),(14,'M123',1,'Carlos Pérez',2,'PECA750101AB1','MASCULINO',NULL,29),(15,'MLP-123',1,'Mayte Lucena Petatan',2,'LUPM021103','FEMENINO',4,30),(26,'EPBR-007',1,'EPIFANIO BIBIANO RAMÍREZ',1,'BIRE670113AT0','MASCULINO',NULL,16);
/*!40000 ALTER TABLE `maestro` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `material`
--

DROP TABLE IF EXISTS `material`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `material` (
  `id_material` bigint NOT NULL AUTO_INCREMENT,
  `descripcion_material` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id_material`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `material`
--

LOCK TABLES `material` WRITE;
/*!40000 ALTER TABLE `material` DISABLE KEYS */;
INSERT INTO `material` VALUES (1,'Cuaderno actualizado'),(2,'Lápiz del número 2 y 1/2'),(3,'Boligrafo'),(5,'Lista de Asistencia');
/*!40000 ALTER TABLE `material` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `puestos`
--

DROP TABLE IF EXISTS `puestos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `puestos` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `descripcion` varchar(255) DEFAULT NULL,
  `nombre_puesto` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKijp17gp1d2a25tqv5goa6ukw6` (`nombre_puesto`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `puestos`
--

LOCK TABLES `puestos` WRITE;
/*!40000 ALTER TABLE `puestos` DISABLE KEYS */;
INSERT INTO `puestos` VALUES (1,'Encargada del Depto. de Servicios Escolares','JEFA DEL DEPARTAMENTO DE SERVICIOS ESCOLARES'),(2,'Subdirector del area de la Subdirección Académica','SUBDIRECTOR ACADÉMICO'),(3,'Jefa del area Académica','JEFA DEL DEPARTAMENTO DE DESARROLLO ACADÉMICO'),(4,'Coordinador de Tutoría del Departamento Académico','COORDINADOR DE TUTORÍA DEL DEPARTAMENTO ACADÉMICO');
/*!40000 ALTER TABLE `puestos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `responsable`
--

DROP TABLE IF EXISTS `responsable`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `responsable` (
  `id_responsable` bigint NOT NULL AUTO_INCREMENT,
  `nombre_responsable` varchar(255) DEFAULT NULL,
  `id_cargo` bigint DEFAULT NULL,
  PRIMARY KEY (`id_responsable`),
  KEY `FK2x3gjs6ltr47p9jm6kfatikhl` (`id_cargo`),
  CONSTRAINT `FK2x3gjs6ltr47p9jm6kfatikhl` FOREIGN KEY (`id_cargo`) REFERENCES `cargo` (`id_cargo`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `responsable`
--

LOCK TABLES `responsable` WRITE;
/*!40000 ALTER TABLE `responsable` DISABLE KEYS */;
INSERT INTO `responsable` VALUES (2,'Juan Pérez',1),(3,'Maria Zavala',2),(4,'Mario Manuel Gutiérrez Bibianoo',2),(5,'JOSÉ JOSÉ PERÉZ',1);
/*!40000 ALTER TABLE `responsable` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `role`
--

DROP TABLE IF EXISTS `role`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `role` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK8sewwnpamngi6b1dwaa88askk` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `role`
--

LOCK TABLES `role` WRITE;
/*!40000 ALTER TABLE `role` DISABLE KEYS */;
INSERT INTO `role` VALUES (1,'ADMIN'),(3,'ALUMNO'),(5,'COORDINADOR'),(2,'MAESTRO'),(4,'TUTOR');
/*!40000 ALTER TABLE `role` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `semana`
--

DROP TABLE IF EXISTS `semana`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `semana` (
  `id_semana` bigint NOT NULL AUTO_INCREMENT,
  `fecha` datetime(6) DEFAULT NULL,
  `numero_semana` int DEFAULT NULL,
  PRIMARY KEY (`id_semana`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `semana`
--

LOCK TABLES `semana` WRITE;
/*!40000 ALTER TABLE `semana` DISABLE KEYS */;
/*!40000 ALTER TABLE `semana` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `semestre`
--

DROP TABLE IF EXISTS `semestre`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `semestre` (
  `id_semestre` bigint NOT NULL AUTO_INCREMENT,
  `fecha_fin` date DEFAULT NULL,
  `fecha_inicio` date DEFAULT NULL,
  `numero_semestre` int DEFAULT NULL,
  `periodo` varchar(255) DEFAULT NULL,
  `activo` tinyint(1) DEFAULT NULL,
  PRIMARY KEY (`id_semestre`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `semestre`
--

LOCK TABLES `semestre` WRITE;
/*!40000 ALTER TABLE `semestre` DISABLE KEYS */;
INSERT INTO `semestre` VALUES (1,'2025-12-12','2025-08-25',1,'Agosto-Diciembre 2025',1),(2,'2026-05-29','2026-01-26',2,'Enero-Junio 2026',0),(3,'2025-12-10','2025-08-10',3,'Ago-Dic 2025',0);
/*!40000 ALTER TABLE `semestre` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `semestre_actividad`
--

DROP TABLE IF EXISTS `semestre_actividad`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `semestre_actividad` (
  `id_semestre_actividad` bigint NOT NULL AUTO_INCREMENT,
  `id_actividad` bigint DEFAULT NULL,
  `id_semestre` bigint DEFAULT NULL,
  `fecha` date DEFAULT NULL,
  `numero_semana` int DEFAULT NULL,
  PRIMARY KEY (`id_semestre_actividad`),
  KEY `FKcpwxoft4oi4cajk5qin9xerct` (`id_actividad`),
  KEY `FK2tlnq11ktwkmwp45fxax67lv3` (`id_semestre`),
  CONSTRAINT `FK2tlnq11ktwkmwp45fxax67lv3` FOREIGN KEY (`id_semestre`) REFERENCES `semestre` (`id_semestre`),
  CONSTRAINT `FKcpwxoft4oi4cajk5qin9xerct` FOREIGN KEY (`id_actividad`) REFERENCES `actividad` (`id_actividad`)
) ENGINE=InnoDB AUTO_INCREMENT=69 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `semestre_actividad`
--

LOCK TABLES `semestre_actividad` WRITE;
/*!40000 ALTER TABLE `semestre_actividad` DISABLE KEYS */;
INSERT INTO `semestre_actividad` VALUES (1,1,1,'2025-05-06',1),(3,1,2,'2025-05-06',1),(4,3,1,'2025-05-20',3),(5,4,1,'2025-05-27',4),(6,5,1,'2025-06-03',5),(7,7,1,'2025-06-10',6),(9,11,2,'2025-10-31',7),(10,12,2,'2025-10-31',9),(11,13,1,'2025-11-30',10),(12,13,2,'2025-11-30',10),(30,14,2,'2025-12-06',14),(48,15,1,NULL,0),(49,15,2,NULL,0),(54,2,1,NULL,0),(55,2,2,NULL,0),(56,17,1,NULL,0),(65,20,1,'2025-12-30',22),(66,20,2,'2026-01-29',1),(67,8,2,'2025-06-17',7),(68,8,1,'2025-06-17',7);
/*!40000 ALTER TABLE `semestre_actividad` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tutor_tutorado`
--

DROP TABLE IF EXISTS `tutor_tutorado`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tutor_tutorado` (
  `id_tutoria` bigint NOT NULL AUTO_INCREMENT,
  `alumno_id` bigint NOT NULL,
  `maestro_id` bigint NOT NULL,
  `estado` varchar(255) NOT NULL,
  `semestre_id` bigint NOT NULL,
  PRIMARY KEY (`id_tutoria`),
  KEY `FKabe1479w1taefe59epjkvpsbt` (`alumno_id`),
  KEY `FK3xfe1ntb7rbo52w6yo2bwcvo7` (`maestro_id`),
  KEY `FKek53y540m741nhxsrk7vhivub` (`semestre_id`),
  CONSTRAINT `FK3xfe1ntb7rbo52w6yo2bwcvo7` FOREIGN KEY (`maestro_id`) REFERENCES `maestro` (`id_maestro`),
  CONSTRAINT `FKabe1479w1taefe59epjkvpsbt` FOREIGN KEY (`alumno_id`) REFERENCES `alumno` (`id`),
  CONSTRAINT `FKek53y540m741nhxsrk7vhivub` FOREIGN KEY (`semestre_id`) REFERENCES `semestre` (`id_semestre`)
) ENGINE=InnoDB AUTO_INCREMENT=27 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tutor_tutorado`
--

LOCK TABLES `tutor_tutorado` WRITE;
/*!40000 ALTER TABLE `tutor_tutorado` DISABLE KEYS */;
INSERT INTO `tutor_tutorado` VALUES (1,2,1,'LIBERADO',1),(3,1,1,'LIBERADO',1),(4,3,1,'NO LIBERADO',1),(5,4,1,'NO LIBERADO',1),(6,5,3,'NO LIBERADO',1),(7,6,3,'NO LIBERADO',1),(8,7,4,'PENDIENTE',1),(9,8,4,'PENDIENTE',1),(11,10,1,'PENDIENTE',1),(12,13,1,'PENDIENTE',1),(13,17,8,'PENDIENTE',1),(14,18,8,'PENDIENTE',1),(16,15,15,'PENDIENTE',1),(17,14,6,'PENDIENTE',1),(18,16,6,'PENDIENTE',1),(19,19,6,'PENDIENTE',1),(20,9,15,'NO LIBERADO',1),(21,30,3,'PENDIENTE',1),(22,34,3,'PENDIENTE',1),(23,39,3,'PENDIENTE',1),(24,31,5,'PENDIENTE',1),(25,32,5,'PENDIENTE',1),(26,33,5,'PENDIENTE',1);
/*!40000 ALTER TABLE `tutor_tutorado` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tutoria_individual`
--

DROP TABLE IF EXISTS `tutoria_individual`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tutoria_individual` (
  `id_tutoria_individual` bigint NOT NULL AUTO_INCREMENT,
  `fecha` date DEFAULT NULL,
  `motivo_tutoria` varchar(255) DEFAULT NULL,
  `id_tutort` bigint DEFAULT NULL,
  PRIMARY KEY (`id_tutoria_individual`),
  KEY `FK5xsmvtgkiqxvsopj56ybhsjv` (`id_tutort`),
  CONSTRAINT `FK5xsmvtgkiqxvsopj56ybhsjv` FOREIGN KEY (`id_tutort`) REFERENCES `tutor_tutorado` (`id_tutoria`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tutoria_individual`
--

LOCK TABLES `tutoria_individual` WRITE;
/*!40000 ALTER TABLE `tutoria_individual` DISABLE KEYS */;
INSERT INTO `tutoria_individual` VALUES (1,'2025-11-10','Problemas de concentración',1),(2,'2025-11-10','Problemas de concentración',3),(3,'2025-12-10','Problemas de concentración',4),(4,'2025-12-10','Problemas de concentración',5),(5,'2025-11-13','gfjghjghjghjfgjghjghj',11),(6,'2025-11-17','Nomás porque si y YA',1),(7,'2025-11-17','No presta atención',12),(8,'2025-11-17','hgjtiyuiyityieyeut',6),(9,'2025-11-17','ghjghkghkhjkhjkhjk',7),(10,'2025-11-17','DFWUIDULWKD,WENJF,HNW,MF,MDFH',8),(11,'2025-11-18','ukhgkhjkhjkhjkhjkhjkh',16);
/*!40000 ALTER TABLE `tutoria_individual` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `password` varchar(255) NOT NULL,
  `username` varchar(255) NOT NULL,
  `id_role` bigint DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKr43af9ap4edm43mmtq01oddj6` (`username`),
  KEY `FKdd7mh9fv3g835kod5rfpdcvs9` (`id_role`),
  CONSTRAINT `FKdd7mh9fv3g835kod5rfpdcvs9` FOREIGN KEY (`id_role`) REFERENCES `role` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=32 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'$2b$10$x8R99k9dHgbBxBd0TItmge.aXq9dLdbJQrzM8CfCVcvUlL0JhKG1u','admin',1),(2,'$2b$10$x8R99k9dHgbBxBd0TItmge.aXq9dLdbJQrzM8CfCVcvUlL0JhKG1u','maestro1',4),(3,'$2b$10$x8R99k9dHgbBxBd0TItmge.aXq9dLdbJQrzM8CfCVcvUlL0JhKG1u','alumno1',3),(4,'$2b$10$x8R99k9dHgbBxBd0TItmge.aXq9dLdbJQrzM8CfCVcvUlL0JhKG1u','tutor1',4),(5,'$2a$10$lnCbVuOFIToNS.XcbJkHKON5ch6DDvenaeLEVD3K/4SEQIYKbdRUq','tutor3',4),(6,'$2a$10$FtS3701PfKWj6So1IGsnBelM2sYBjMUMOTXNt0aPgyfc6tx0eDSCG','tutor2',4),(16,'$2a$10$moFoEY7vJSJ/GJ/WzZ9Bv.zUyaB0XkYhTCqfFlghCZnPQZZwOBda.','tutor4',4),(27,'$2a$10$aXIK6n8uKGmYzLRt55kUOOzKCGAETVMiTqPBzIQ5W0TFKIec5QQgS','tutor5',4),(28,'$2a$10$abHsncf/cd7k2XWOfxozdOGnNQJX/W9/kXNZh3g5Ghmdd23Oe4En2','tutor6',4),(29,'$2a$10$.OD6w86j8liNRcekU1lsdepaXD9CxxkPqCrhR7KRcKo7ztU.mvJ2a','tutor7',4),(30,'$2a$10$D14wkn4V6klhJOAyx5H/9ehGteXCvwkNjxjaOlzw/IIjnqyIRgNi2','tutor8',4),(31,'$2a$10$XSOssplQs348ryUxPAiBL.4fpgtUUbuBFsI4YJnse2xQAdl5UDk1S','coord',5);
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-12-14  5:13:24
