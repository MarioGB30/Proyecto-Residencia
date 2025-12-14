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

-- Dump completed on 2025-12-14  5:14:49
-- MySQL dump 10.13  Distrib 8.0.41, for Win64 (x86_64)
--
-- Host: localhost    Database: comiteacademico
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
-- Table structure for table `alumnos`
--

DROP TABLE IF EXISTS `alumnos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `alumnos` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `nombre_completo` varchar(150) NOT NULL,
  `celular` varchar(10) DEFAULT NULL,
  `numero_control` varchar(8) NOT NULL,
  `semestre` int NOT NULL,
  `telefono_fijo` varchar(10) DEFAULT NULL,
  `carrera_id` bigint NOT NULL,
  `usuario_id` bigint DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKg8tvf9vkrby9us8vm7nis4oqj` (`numero_control`),
  UNIQUE KEY `UKac6nakaxcb3m1cob46cd453ba` (`usuario_id`),
  KEY `FKf5oh6efmksfdmbwyhjft54l72` (`carrera_id`),
  CONSTRAINT `FKf5oh6efmksfdmbwyhjft54l72` FOREIGN KEY (`carrera_id`) REFERENCES `carreras` (`id`),
  CONSTRAINT `FKgyotlwblac9ltudqtddcxosvm` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `alumnos`
--

LOCK TABLES `alumnos` WRITE;
/*!40000 ALTER TABLE `alumnos` DISABLE KEYS */;
INSERT INTO `alumnos` VALUES (1,'MARIO MANUEL GUTIÉRREZ BIBIANO','7451000475','20520359',11,'S/TF',2,2),(4,'JOSUE NATÁN PARRA ESPINO','7471148854','20520335',11,'S/TF',2,8),(5,'JESUS JOSE DIEGO FAJARDO','1234567890','20520345',11,'S/TF',2,9),(6,'BRANDON BEDOLLA MAGALLON','7471148866','20520380',10,'S/TF',3,10),(7,'CARLOS MANUEL','9876543210','12345678',7,'S/TF',5,11);
/*!40000 ALTER TABLE `alumnos` ENABLE KEYS */;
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
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK26lyngkrhv906vv5b6gklx7rj` (`nombre`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `carreras`
--

LOCK TABLES `carreras` WRITE;
/*!40000 ALTER TABLE `carreras` DISABLE KEYS */;
INSERT INTO `carreras` VALUES (3,'Contabilidad'),(5,'Ingeniería en Gestión Empresarial'),(2,'Ingeniería en Sistemas Computacionales'),(4,'Ingeniería Informatica');
/*!40000 ALTER TABLE `carreras` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `categoria_lineamientos`
--

DROP TABLE IF EXISTS `categoria_lineamientos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `categoria_lineamientos` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `nombre_capitulo` varchar(255) NOT NULL,
  `numero_capitulo` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categoria_lineamientos`
--

LOCK TABLES `categoria_lineamientos` WRITE;
/*!40000 ALTER TABLE `categoria_lineamientos` DISABLE KEYS */;
INSERT INTO `categoria_lineamientos` VALUES (3,'GENERALIDADES','5.4.1'),(4,'DE LOS CURSOS Y LA ACREDITACIÓN DE ASIGNATURA ','5.4.2'),(5,'DE LOS DESEMPEÑOS EN LA EVALUACIÓN ','5.4.3'),(6,'DEL (DE LA) PROFESOR(A)','5.4.4'),(7,'DEL ESTUDIANTE ','5.4.5'),(8,'DE LAS CAUSAS DE BAJA DEL INSTITUTO','5.4.6');
/*!40000 ALTER TABLE `categoria_lineamientos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `dictamenes`
--

DROP TABLE IF EXISTS `dictamenes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `dictamenes` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `desicion_final` varchar(255) DEFAULT NULL,
  `fecha` datetime(6) DEFAULT NULL,
  `folio` varchar(255) NOT NULL,
  `refrencia_a` varchar(255) NOT NULL,
  `director_a_id` bigint NOT NULL,
  `recomendacion_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKq0n91rkj8awb1w9g1p3qf0pkv` (`folio`),
  UNIQUE KEY `UKcvuaicfiqf1topw6rfa91tsup` (`recomendacion_id`),
  KEY `FK2xq526399bpsk9in2lo08ou6a` (`director_a_id`),
  CONSTRAINT `FK2pg67nv60hl5awpvvo08iq1jp` FOREIGN KEY (`recomendacion_id`) REFERENCES `recomendaciones` (`id`),
  CONSTRAINT `FK2xq526399bpsk9in2lo08ou6a` FOREIGN KEY (`director_a_id`) REFERENCES `empleados` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `dictamenes`
--

LOCK TABLES `dictamenes` WRITE;
/*!40000 ALTER TABLE `dictamenes` DISABLE KEYS */;
INSERT INTO `dictamenes` VALUES (1,'SE AUTORIZA POR UNICA OCASIÓN','2025-10-05 18:00:00.000000','DICT-2025-001','Solicitud SOL-2024-001 - Solicitud de revisión de calificaciones',1,1),(2,'SE AUTORIZA POR UNICA OCASIÓN','2025-10-05 18:00:00.000000','DICT-2025-012','Solicitud SOL-2024-002 - Solicitud de revisión de calificaciones',3,12),(5,'NO SE AUTORIZA','2025-10-05 18:00:00.000000','DICT-2025-003','Solicitud SOL-2024-003 - Solicitud llevar materia extra',1,14),(6,'NO SE AUTORIZA','2025-10-05 18:00:00.000000','DICT-2025-004','Solicitud SOL-2024-004 - Solicitud llevar materia extra',1,15),(7,'SE AUTORIZA POR UNICA OCASIÓN','2025-10-05 18:00:00.000000','DICT-2025-005','Solicitud SOL-2024-005 - Llevar materia extemporanea en verano',1,16),(8,'NO SE AUTORIZA','2025-10-05 18:00:00.000000','DICT-2025-013','Solicitud SOL-20251006-159 - Llevar materia extemporanea en verano',1,17),(9,'SE AUTORIZA POR UNICA OCASIÓN','2025-10-05 18:00:00.000000','DICT-2025-014','Solicitud SOL-20251003-799 - solicitud de semestre 13',3,18);
/*!40000 ALTER TABLE `dictamenes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `empleado_puesto_comite`
--

DROP TABLE IF EXISTS `empleado_puesto_comite`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `empleado_puesto_comite` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `empleado_id` bigint NOT NULL,
  `puesto_id` bigint NOT NULL,
  `id_empleado` bigint DEFAULT NULL,
  `id_puesto` bigint DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FKb9w74j6u1shmrswvykeu2d9f` (`empleado_id`),
  KEY `FK5acmithbm4wad2g53pol5rcph` (`puesto_id`),
  KEY `FKg85vmakt0admv779a4fvws8o` (`id_empleado`),
  KEY `FKcgr9nbugvfq3consq4fuqy1wm` (`id_puesto`),
  CONSTRAINT `FK5acmithbm4wad2g53pol5rcph` FOREIGN KEY (`puesto_id`) REFERENCES `puestos_comite` (`id`),
  CONSTRAINT `FKb9w74j6u1shmrswvykeu2d9f` FOREIGN KEY (`empleado_id`) REFERENCES `empleados` (`id`),
  CONSTRAINT `FKcgr9nbugvfq3consq4fuqy1wm` FOREIGN KEY (`id_puesto`) REFERENCES `puestos_comite` (`id`),
  CONSTRAINT `FKg85vmakt0admv779a4fvws8o` FOREIGN KEY (`id_empleado`) REFERENCES `empleados` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `empleado_puesto_comite`
--

LOCK TABLES `empleado_puesto_comite` WRITE;
/*!40000 ALTER TABLE `empleado_puesto_comite` DISABLE KEYS */;
INSERT INTO `empleado_puesto_comite` VALUES (1,1,1,NULL,NULL),(4,3,3,NULL,NULL);
/*!40000 ALTER TABLE `empleado_puesto_comite` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `empleado_rol`
--

DROP TABLE IF EXISTS `empleado_rol`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `empleado_rol` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `empleado_id` bigint NOT NULL,
  `rol_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FKltn3q83653atwctm9ys77a8r7` (`empleado_id`),
  KEY `FKtll6odb525uhhmtdfg688yjfs` (`rol_id`),
  CONSTRAINT `FKltn3q83653atwctm9ys77a8r7` FOREIGN KEY (`empleado_id`) REFERENCES `empleados` (`id`),
  CONSTRAINT `FKtll6odb525uhhmtdfg688yjfs` FOREIGN KEY (`rol_id`) REFERENCES `roles` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `empleado_rol`
--

LOCK TABLES `empleado_rol` WRITE;
/*!40000 ALTER TABLE `empleado_rol` DISABLE KEYS */;
INSERT INTO `empleado_rol` VALUES (1,1,3),(5,3,3);
/*!40000 ALTER TABLE `empleado_rol` ENABLE KEYS */;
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
  `telefono_fijo` varchar(10) DEFAULT NULL,
  `usuario_id` bigint DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK5jx8qrcl7vcai70rvphql59v5` (`clave_empleado`),
  UNIQUE KEY `UKsjpxfuol5uag54oxbayrfuuii` (`usuario_id`),
  CONSTRAINT `FKf5la9sef5mevf72dun7f2rxu4` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `empleados`
--

LOCK TABLES `empleados` WRITE;
/*!40000 ALTER TABLE `empleados` DISABLE KEYS */;
INSERT INTO `empleados` VALUES (1,'EMP001','Juan Pérez','7441234567','7478901234',4),(3,'EMP002','Jose López','1234567890','S/TF',6);
/*!40000 ALTER TABLE `empleados` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `firmasqr`
--

DROP TABLE IF EXISTS `firmasqr`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `firmasqr` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `ruta_firma` varchar(255) NOT NULL,
  `empleado_id` bigint DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKswyfh8pi4je5bk53yntdkvhh7` (`ruta_firma`),
  UNIQUE KEY `UK4q12yu66kkyb8r9opyvmt6k8j` (`empleado_id`),
  CONSTRAINT `FKrrp5tsoywpsyl04osry7s15bb` FOREIGN KEY (`empleado_id`) REFERENCES `empleados` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `firmasqr`
--

LOCK TABLES `firmasqr` WRITE;
/*!40000 ALTER TABLE `firmasqr` DISABLE KEYS */;
INSERT INTO `firmasqr` VALUES (5,'C:/firmas/firma123.png',1),(6,'C:/firmas/firma123456.png',3);
/*!40000 ALTER TABLE `firmasqr` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `fojas`
--

DROP TABLE IF EXISTS `fojas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `fojas` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `es_extratemporal` bit(1) NOT NULL,
  `mes` varchar(255) NOT NULL,
  `numero_foja` varchar(255) NOT NULL,
  `libro_id` bigint NOT NULL,
  `reunion_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKpef0o447sb8ynv7ecv7inyb0u` (`es_extratemporal`),
  UNIQUE KEY `UKo7syebgnwfb6889jigg5wrlta` (`mes`),
  UNIQUE KEY `UKkn46v8pnpt106df4uto5irg3l` (`numero_foja`),
  KEY `FKjtn6jt1t7hx21eik8tx0jhatj` (`libro_id`),
  KEY `FKpn52lvvx11shp65tsevncr3af` (`reunion_id`),
  CONSTRAINT `FKjtn6jt1t7hx21eik8tx0jhatj` FOREIGN KEY (`libro_id`) REFERENCES `libros` (`id`),
  CONSTRAINT `FKpn52lvvx11shp65tsevncr3af` FOREIGN KEY (`reunion_id`) REFERENCES `reuniones` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `fojas`
--

LOCK TABLES `fojas` WRITE;
/*!40000 ALTER TABLE `fojas` DISABLE KEYS */;
INSERT INTO `fojas` VALUES (1,_binary '\0','ENERO','F-2024-001',1,1);
/*!40000 ALTER TABLE `fojas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `libros`
--

DROP TABLE IF EXISTS `libros`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `libros` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `anio` varchar(255) NOT NULL,
  `nombre` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKg5wwj6ocnarewe4kemwvsue4n` (`anio`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `libros`
--

LOCK TABLES `libros` WRITE;
/*!40000 ALTER TABLE `libros` DISABLE KEYS */;
INSERT INTO `libros` VALUES (1,'2025','Libro de Actas 1');
/*!40000 ALTER TABLE `libros` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `manual_lineamientos`
--

DROP TABLE IF EXISTS `manual_lineamientos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `manual_lineamientos` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `descripcion` text,
  `sub_capitulo` varchar(255) NOT NULL,
  `categoria_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FKgrq16qf2nfn1nvgns0bwxsop8` (`categoria_id`),
  CONSTRAINT `FKgrq16qf2nfn1nvgns0bwxsop8` FOREIGN KEY (`categoria_id`) REFERENCES `categoria_lineamientos` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=62 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `manual_lineamientos`
--

LOCK TABLES `manual_lineamientos` WRITE;
/*!40000 ALTER TABLE `manual_lineamientos` DISABLE KEYS */;
INSERT INTO `manual_lineamientos` VALUES (1,'Al inicio del curso debe aplicarse una evaluación diagnóstica al estudiante, con base en las competencias previas requeridas para el desarrollo de las competencias específicas de la asignatura. Esta evaluación no forma parte de la evaluación sumativa...','5.4.1.1',3),(2,'Cada asignatura del plan de estudios es instrumentada a través de cursos, \nlos cuales son de carácter: ordinario, repetición, y especial; y pueden \nimpartirse en periodo semestral o de verano.','5.4.1.2',3),(3,'En un periodo semestral, cada curso tendrá una duración de 16 semanas \nefectivas, considerando el contenido en horas-semana indicado en el \nprograma de la asignatura. Para el caso del periodo de verano, tendrá una \nduración de seis semanas efectivas.','5.4.1.3',3),(4,'Las competencias a evaluar, estrategias e instrumentos de evaluación, \nproyectos formativos e integradores, para cada asignatura se deben dar a \nconocer al estudiante al inicio del curso, de acuerdo con la instrumentación \ndidáctica (ver Anexo I), elaborada de manera colegiada en la Academia y \npresentada por el profesor.','5.4.1.4',3),(5,'La evaluación formativa se realiza durante todo el curso.','5.4.1.5',3),(6,'La integración de la evaluación sumativa se realiza al final del \ncurso con el objeto de verificar el alcance de la competencia de la asignatura \nmediante los métodos, técnicas e instrumentos de evaluación.','5.4.1.6',3),(7,'Para que se acredite una asignatura es indispensable que se alcance el \n100% de las competencias establecidas en el programa de estudio.','5.4.2.1',4),(8,'Para acreditar una asignatura el estudiante, tiene derecho a la evaluación \nde primera oportunidad y evaluación de segunda oportunidad en los \ncursos ordinario, repetición y especial. ','5.4.2.2',4),(9,'El curso ordinario es cuando el estudiante cursa una asignatura por primera \nvez.','5.4.2.3',4),(10,'El curso de repetición es cuando el estudiante no alcanzó las competencias \nen el curso ordinario y cursa la asignatura por segunda vez. Debe cursarse \nde manera obligatoria en el período posterior al que no acreditó la asignatura, \nsiempre y cuando ésta se ofrezca. En el curso de repetición de la asignatura \nno se toman en cuenta ninguna de las competencias que el estudiante haya \nalcanzado en el curso ordinario.','5.4.2.4',4),(11,'El curso especial es cuando el estudiante no acreditó la asignatura en curso \nde repetición y cursa dicha asignatura por tercera vez. El estudiante tiene \nderecho a cursar la asignatura por única vez en curso especial en el siguiente \nperíodo semestral o en verano, siempre y cuando ésta se ofrezca. Con base \na las causas de baja definitiva del Instituto (apartado 5.4.6), si el estudiante no acredita la asignatura en el curso especial es dado de baja definitiva de su plan de estudios del Instituto de adscripción.','5.4.2.5',4),(12,'El estudiante que causó baja definitiva por no acreditar el curso especial, \ntendrá la oportunidad de un solo reingreso al mismo Instituto a un plan de \nestudios diferente -de acuerdo con la recomendación del Comité Académico- \nsiempre y cuando el Instituto cuente con las condiciones, recursos y de \nacuerdo con la capacidad del mismo, cumpliendo el proceso de admisión. ','5.4.2.6',4),(13,'El curso ordinario semipresencial es la forma (es decir, la modalidad) que \nel estudiante puede acreditar el curso ordinario, sin asistir de manera regular \n(actividad semipresencial), que le permita mostrar el alcance de las \ncompetencias establecidas en el programa de la asignatura. El estudiante lo \nsolicita, con al menos dos semanas de anticipación a las reinscripciones en \nla División de Estudios Profesionales o su equivalente en los Institutos \nTecnológicos Descentralizados, quien hace llegar al Departamento \nAcadémico correspondiente las evidencias de las competencias previas \nestablecidas en el programa de asignatura presentadas por el estudiante, \npara que a través de una comisión de profesores las evalúen y con base en \nellas, la División de Estudios Profesionales o su equivalente en los Institutos \nTecnológicos Descentralizados, autorice la inscripción del estudiante al curso \nordinario semipresencial correspondiente. En caso de no acreditar el curso \nordinario semipresencial debe solicitar la asignatura en curso de repetición. ','5.4.2.7',4),(14,'El curso de repetición y el curso especial no se autorizan en modalidad \nsemipresencial, es decir, no se permiten curso de repetición semipresencial, \nni curso especial semipresencial.','5.4.2.8',4),(15,'En un solo curso se pueden inscribir indistintamente estudiantes en ordinario, \nrepetición y especial.','5.4.2.9',4),(16,'La evaluación de primera oportunidad, es la evaluación sumativa que se \nrealiza mediante evidencias por primera ocasión a las competencias \n(específicas y genéricas) que integran el curso, durante el periodo planeado \ny señalado por el profesor. Éste debe notificar, en dicho periodo, al estudiante \nel nivel de desempeño alcanzado de la competencia y de ser necesario \nestablecer las estrategias para complementar dichas evidencias, para la \nevaluación de segunda oportunidad.','5.4.2.10',4),(17,'La evaluación de segunda oportunidad, es la evaluación sumativa de \ncomplementación, que cumple con la integración de la(s) evidencia(s) no \npresentada(s) o incompleta(s) en la evaluación de primera oportunidad y se \nrealiza al finalizar el curso de acuerdo con las fechas programadas por la \ninstitución.','5.4.2.11',4),(18,'La escala de valoración es de 0 (cero) a 100 (cien) en cualquier \noportunidad de evaluación que se considere en este lineamiento y la \nvaloración mínima de acreditación de una asignatura es de 70 (setenta). ','5.4.2.12',4),(19,'En cualquiera de los cursos –ordinario, repetición y especial-, si en la \nevaluación de segunda oportunidad de una asignatura no se aprueba el \n100% de las competencias, se asienta la calificación de la asignatura como \nNA (competencia no alcanzada), que también corresponde a la no \nacreditación de la asignatura.','5.4.2.13',4),(20,'El desempeño del (de la) profesor(a) en cualquiera de los cursos \n(ordinario, repetición y especial), debe de sujetarse a la evaluación docente \npor el estudiante, la cual se realiza antes de concluir el curso.','5.4.2.14',4),(21,'Sólo existen dos opciones de desempeño en la evaluación de competencias \nconsiderada: Competencia alcanzada o Competencia no alcanzada. La \nopción de desempeño de competencia alcanzada está integrada por cuatro \nniveles de desempeño: excelente, notable, bueno y suficiente; mientras que \nla opción de desempeño de competencia no alcanzada solo tiene el nivel de \ndesempeño insuficiente.','5.4.3.1',5),(22,'La opción de desempeño “Competencia alcanzada” se considera cuando el \nestudiante ha demostrado las evidencias de una competencia específica, en \ncaso contrario se trata de una “Competencia no alcanzada”. ','5.4.3.2',5),(23,'Para que el estudiante acredite una asignatura, debe ser evaluado en todas y cada una de las competencias de la misma, y el nivel de desempeño \nalcanzado por el estudiante estará sustentado en las evidencias y \ncumplimiento de los indicadores de alcance definidos en la instrumentación \ndidáctica.','5.4.3.3',5),(24,'Los resultados de las evaluaciones de cada competencia se promedian para \nobtener la calificación de la asignatura, siempre y cuando se hayan \nalcanzado todas las competencias.','5.4.3.4',5),(25,'Las valoraciones numéricas asignadas por el profesor, a una competencia, indican el nivel de desempeño con que el estudiante alcanzó la competencia y estará sustentada en los métodos, técnicas e instrumentos de evaluación que utilice el (la) profesor(a) para la asignatura, tomando como referencia los indicadores de alcance que se describen en la Tabla 1 que a continuación se presenta.','5.4.3.5',5),(26,'Al inicio del curso debe realizar la siguiente actividad:\nEntregar al estudiante el programa de estudios de la asignatura y el perfil de \negreso, de su plan de estudio vigente.','5.4.4.1',6),(27,'Al inicio del curso debe realizar la siguiente actividad: \nInforma al estudiante acerca de la asignatura con base en la instrumentación \ndidáctica: \n Caracterización de la asignatura (aporte al perfil de egreso, \nimportancia de la asignatura, relación con otras asignaturas). \n Competencias previas. \n Competencias específicas y genéricas a desarrollar. \n Temas para desarrollar las competencias. \n Actividades de enseñanza y aprendizaje. \n Prácticas. \n Proyecto de asignatura (formativo e integrador). \n Estrategias y criterios de evaluación. \n Fuentes de información.','5.4.4.2',6),(28,'Al inicio del curso debe realizar la siguiente actividad: \nVerifica a los estudiantes que están inscritos en su curso para tener derecho \nal proceso educativo de calidad. ','5.4.4.3',6),(29,'Al inicio del curso debe realizar la siguiente actividad: \nRealiza la evaluación diagnóstica. ','5.4.4.4',6),(30,'Durante el curso debe realizar la siguiente actividad: \nProporciona retroalimentación continua y oportuna al estudiante del avance \nen su proceso de aprendizaje y de las evidencias del mismo.\n','5.4.4.5',6),(31,'Durante el curso debe realizar la siguiente actividad: \nComunica al estudiante los resultados de las evaluaciones formativas en un \ntiempo máximo de cinco días hábiles después de sus aplicaciones; así como \nlas áreas de oportunidad para la mejora en el desarrollo de las actividades \nque le permitan aspirar a un mejor nivel de desempeño en las evaluaciones \nposteriores. ','5.4.4.6',6),(32,'Durante el curso debe realizar la siguiente actividad: \nEstablece las estrategias para complementar las evidencias con los \nestudiantes que no alcanzaron las competencias de la asignatura.\n','5.4.4.7',6),(33,'Durante el curso debe realizar la siguiente actividad: \nReporta al Departamento Académico correspondiente la valoración numérica \ndel nivel de desempeño de las competencias alcanzadas por los estudiantes, \nen los tiempos establecidos en la instrumentación didáctica.\n','5.4.4.8',6),(34,'Al finalizar el curso debe realizar la siguiente actividad: \nRealiza la evaluación sumativa e informa a los estudiantes el nivel de \ndesempeño alcanzado en la asignatura y de su acreditación.\n','5.4.4.9',6),(35,'Al finalizar el curso debe realizar la siguiente actividad:  \nCaptura y entrega al Departamento Académico correspondiente la \nvaloración numérica del nivel de desempeño alcanzado por los estudiantes \nen el curso, en el acta correspondiente debidamente firmada y en los tiempos \nestablecidos en la institución.','5.4.4.10',6),(36,'El estudiante de nuevo ingreso debe cursar obligatoriamente las asignaturas \nque se le asignen por la División de Estudios Profesionales o su equivalente \nen los Institutos Tecnológicos Descentralizados.','5.4.5.1',7),(37,'Debe realizar la evaluación diagnóstica que aplique el (la) profesor(a) y asistir a las sesiones de tutoría y/o asesoría académica que le indique conforme a los programas institucionales, con base en los resultados de su evaluación. \n\n','5.4.5.2',7),(38,'Debe concluir el plan de estudios, incluyendo los periodos en que no se haya reinscrito, en un mínimo de siete y máximo de doce periodos semestrales. \n','5.4.5.3',7),(39,'Su carga académica debe ser de veinte créditos como mínimo (a excepción de cuando se llevan dos cursos especiales) y, treinta y seis como máximo, con excepción de lo que se indique en los lineamientos vigentes referentes al Servicio Social y Residencia Profesional (ver CAPÍTULO 11 y CAPÍTULO \n12).','5.4.5.4',7),(40,'Tiene derecho a dar de baja parcial la asignatura de acuerdo con las \ncondiciones previstas en el apartado 5.4.6.\n','5.4.5.5',7),(41,'Debe presentarse en el lugar, fecha y hora señaladas para desarrollar la \nactividad que genera la evidencia de una competencia, de acuerdo con la \ninstrumentación didáctica del curso presentada por el profesor(a), de no \nhacerlo no se le considera para la evaluación, salvo situaciones justificadas.\n','5.4.5.6',7),(42,'Tiene una evaluación de primera oportunidad para la acreditación de cada \ncompetencia en el curso. ','5.4.5.7',7),(43,'Recibe los resultados de las evaluaciones formativas en un tiempo máximo \nde cinco días hábiles después de la aplicación, así como la indicación del (de \nla) profesor(a) de las áreas de oportunidad para la mejora en el desarrollo de \nlas actividades que le permitan aspirar a un mejor nivel de desempeño en las \nevaluaciones posteriores.','5.4.5.8',7),(44,'De no lograr “Competencia alcanzada” en la evaluación de primera oportunidad, tiene derecho a la evaluación de segunda oportunidad. \n','5.4.5.9',7),(45,'Una vez que el estudiante ha recibido su retroalimentación por parte del \nprofesor, y de no estar de acuerdo con su evaluación final, puede manifestar \nsu inconformidad por escrito (con evidencias) a la División de Estudios \nProfesionales o su equivalente en los Institutos Tecnológicos \nDescentralizados durante los cinco días hábiles posteriores al cierre del \nperiodo de acuerdo con las fechas programadas por la institución. \n','5.4.5.10',7),(46,'Si en la segunda oportunidad del curso ordinario no alcanza el 100% de \nlas competencias, tiene derecho a repetir la asignatura en el periodo posterior \nen que se ofrezca.\n','5.4.5.11',7),(47,'Tiene derecho a cursar en repetición sólo una vez cada asignatura y debe \nhacerlo en el período escolar inmediato en que se ofrezca ésta, siempre y \ncuando el Instituto cuente con las condiciones y recursos. \n','5.4.5.12',7),(48,'El estudiante solo lleva hasta un máximo de dos asignaturas en curso \nordinario semipresencial por periodo, y cumplir con la carga académica \nmínima y máxima de acuerdo con el numeral 5.4.5.4 del presente \nlineamiento.\n','5.4.5.13',7),(49,'El estudiante solo solicita hasta un máximo de dos cursos especiales por \nperiodo, sin derecho a cursar otras asignaturas. En caso de que el Instituto \nno ofrezca ninguna de las dos asignaturas en curso especial, y con base en \nun análisis previo por parte del Comité Académico, se le considerará al \nestudiante la reinscripción con carga mínima de acuerdo con el numeral \n5.4.5.4 del presente lineamiento.\n','5.4.5.14',7),(50,'El estudiante que registre un curso especial puede reinscribirse con una \ncarga máxima de veinte créditos, estos incluyen los créditos del curso \nespecial.\n','5.4.5.15',7),(51,'Debe evaluar al (a la) profesor(a) de cada una de las asignaturas \ncursadas.\n','5.4.5.16',7),(52,'De la baja parcial: Todo estudiante que haya cursado al menos un semestre en el Instituto, tiene derecho a solicitar baja parcial en algunas asignaturas en curso ordinario, durante el transcurso de 10 días hábiles a partir del inicio oficial de los cursos, respetando siempre el criterio de carga mínima reglamentaria del numeral 5.4.5.4 y que no sean en cursos de repetición o especial. ','5.4.6.1',8),(53,'De la baja parcial: Para realizar este trámite, el estudiante manifiesta su determinación por escrito a la División de Estudios Profesionales o su equivalente en los Institutos Tecnológicos Descentralizados, quien notifica al Departamento de Servicios Escolares o su equivalente en los Institutos Tecnológicos Descentralizados, si procede la baja. Lo anterior a excepción de lo que se indique en los lineamientos vigentes referentes al Servicio Social y \nResidencia Profesional (ver CAPÍTULO 11 y CAPÍTULO 12).','5.4.6.2',8),(54,'De la baja parcial: Una baja parcial autorizada no registra calificación en la asignatura.','5.4.6.3',8),(55,'De la baja temporal: \nTodo estudiante que haya cursado al menos un semestre en el Instituto, tiene \nderecho a solicitar baja temporal en la totalidad de las asignaturas en que \nesté inscrito, dentro de los 20 días hábiles a partir del inicio oficial de los \ncursos. Para realizar este trámite, el estudiante manifiesta su determinación \npor escrito al (a la) Jefe(a) de la División de Estudios Profesionales o su \nequivalente en los Institutos Tecnológicos Descentralizados, quien notifica al \n(a la) Jefe(a) del Departamento de Servicios Escolares si procede la baja. Si \nla solicitud no se realizó en los 20 días hábiles, el estudiante debe manifestar su determinación por escrito al Comité Académico. Lo anterior a excepción de lo que se indique en los lineamientos vigentes referentes al Servicio Social y Residencia Profesional (ver CAPÍTULO 11 y CAPÍTULO 12).\n','5.4.6.4 ',8),(56,'De la baja temporal: Una baja temporal autorizada no registra calificación en las asignaturas.','5.4.6.5',8),(57,'De la baja temporal: Contravenga las disposiciones reglamentarias, alterando el funcionamiento de la institución o por actos de indisciplina. \n','5.4.6.6',8),(58,'De la baja definitiva: \nNo acredite una asignatura en curso especial. \n','5.4.6.7',8),(59,'De la baja definitiva:\nCuando haya agotado los 12 (doce) periodos escolares semestrales permitidos como máximo para concluir su plan de estudios.\n','5.4.6.8 ',8),(60,'De la baja definitiva:\nContravenga las disposiciones reglamentarias del Manual de Lineamientos \nAcadémico-Administrativos del TecNM y propias del Instituto Tecnológico, \nalterando el funcionamiento de la institución o por actos de indisciplina. ','5.4.6.9',8),(61,'De la baja definitiva:\nEl estudiante puede solicitar y recibir el certificado parcial \ncorrespondiente a las asignaturas acreditadas.\n','5.4.6.10',8);
/*!40000 ALTER TABLE `manual_lineamientos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `manual_lineamientos_dictamenes`
--

DROP TABLE IF EXISTS `manual_lineamientos_dictamenes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `manual_lineamientos_dictamenes` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `dictamen_id` bigint NOT NULL,
  `manual_lineamiento_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FKlww16tcwci7wilf7dyfqwm39m` (`dictamen_id`),
  KEY `FK1p4mr9568ax3kbw3yajc6xhr3` (`manual_lineamiento_id`),
  CONSTRAINT `FK1p4mr9568ax3kbw3yajc6xhr3` FOREIGN KEY (`manual_lineamiento_id`) REFERENCES `manual_lineamientos` (`id`),
  CONSTRAINT `FKlww16tcwci7wilf7dyfqwm39m` FOREIGN KEY (`dictamen_id`) REFERENCES `dictamenes` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `manual_lineamientos_dictamenes`
--

LOCK TABLES `manual_lineamientos_dictamenes` WRITE;
/*!40000 ALTER TABLE `manual_lineamientos_dictamenes` DISABLE KEYS */;
INSERT INTO `manual_lineamientos_dictamenes` VALUES (1,1,2),(2,1,3),(3,1,1),(4,2,36),(5,2,35),(6,2,34),(7,5,18),(8,5,19),(9,6,2),(10,6,1),(11,7,2),(12,7,1),(13,9,2),(14,9,1);
/*!40000 ALTER TABLE `manual_lineamientos_dictamenes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `manual_lineamientos_recomendaciones`
--

DROP TABLE IF EXISTS `manual_lineamientos_recomendaciones`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `manual_lineamientos_recomendaciones` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `manual_lineamiento_id` bigint NOT NULL,
  `recomendacion_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FKqu6qqrd4wxfj6a0hrry0fjxua` (`manual_lineamiento_id`),
  KEY `FKqwvkigi91ggeefqr5fph6fm62` (`recomendacion_id`),
  CONSTRAINT `FKqu6qqrd4wxfj6a0hrry0fjxua` FOREIGN KEY (`manual_lineamiento_id`) REFERENCES `manual_lineamientos` (`id`),
  CONSTRAINT `FKqwvkigi91ggeefqr5fph6fm62` FOREIGN KEY (`recomendacion_id`) REFERENCES `recomendaciones` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `manual_lineamientos_recomendaciones`
--

LOCK TABLES `manual_lineamientos_recomendaciones` WRITE;
/*!40000 ALTER TABLE `manual_lineamientos_recomendaciones` DISABLE KEYS */;
INSERT INTO `manual_lineamientos_recomendaciones` VALUES (2,1,1),(3,2,1),(4,1,12),(5,2,12),(6,61,14),(7,60,14),(8,1,15),(9,2,15),(10,27,16),(11,1,16),(12,39,17),(13,53,17),(14,52,18),(15,53,18);
/*!40000 ALTER TABLE `manual_lineamientos_recomendaciones` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `puestos_comite`
--

DROP TABLE IF EXISTS `puestos_comite`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `puestos_comite` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `descripcion` varchar(255) DEFAULT NULL,
  `nombre_puesto` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKe3x1vdvtokpgc54yiaet5nsx` (`nombre_puesto`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `puestos_comite`
--

LOCK TABLES `puestos_comite` WRITE;
/*!40000 ALTER TABLE `puestos_comite` DISABLE KEYS */;
INSERT INTO `puestos_comite` VALUES (1,'Encargado de liderar el comitéeee','Presidente'),(3,'Encargado de ayudar a liderar el comité','Vicepresidente'),(4,'Coordina las carreras de Ingeniería en Sistemas e Informatica','Coordinador de Sistemas e Informatica');
/*!40000 ALTER TABLE `puestos_comite` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `recomendaciones`
--

DROP TABLE IF EXISTS `recomendaciones`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `recomendaciones` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `folio` varchar(255) NOT NULL,
  `motivos` varchar(255) NOT NULL,
  `numero_rec` int NOT NULL,
  `se_recomienda` bit(1) NOT NULL,
  `presidente_comite_id` bigint NOT NULL,
  `reunion_id` bigint NOT NULL,
  `solicitud_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK3rhi370gqqx6qnvhngc9x3il1` (`folio`),
  UNIQUE KEY `UK4j4hu9uoyw6g3lyei6gtd61v2` (`numero_rec`),
  UNIQUE KEY `UKqf7xas059wf1ke6aq1tipqgvi` (`solicitud_id`),
  KEY `FKc311kjvjnpj11gmnw7oolvpli` (`reunion_id`),
  KEY `FK_presidente_comite` (`presidente_comite_id`),
  CONSTRAINT `FK_presidente_comite` FOREIGN KEY (`presidente_comite_id`) REFERENCES `empleados` (`id`),
  CONSTRAINT `FKc311kjvjnpj11gmnw7oolvpli` FOREIGN KEY (`reunion_id`) REFERENCES `reuniones` (`id`),
  CONSTRAINT `FKmpebfopr5k8npqel6qqim3ymv` FOREIGN KEY (`solicitud_id`) REFERENCES `solicitudes` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `recomendaciones`
--

LOCK TABLES `recomendaciones` WRITE;
/*!40000 ALTER TABLE `recomendaciones` DISABLE KEYS */;
INSERT INTO `recomendaciones` VALUES (1,'REC-2024-001','Se aprueba por cumplir con los requisitos',1,_binary '',1,1,1),(12,'REC-2025-002','5ytruyiuyiuyoioo',12,_binary '',1,1,2),(14,'REC-2025-003','DEBIDO A LOS LINEAMIENTOS ANEXADOS',3,_binary '\0',1,1,4),(15,'REC-2025-004','Es Aptisima',4,_binary '',1,1,5),(16,'REC-2025-005','PQ SI Y YA',5,_binary '',1,1,6),(17,'REC-2025-013','aaaaaaaaaa',13,_binary '',1,1,8),(18,'REC-2025-014','ertretertertyr',14,_binary '\0',1,1,7);
/*!40000 ALTER TABLE `recomendaciones` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `reuniones`
--

DROP TABLE IF EXISTS `reuniones`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `reuniones` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `fecha` datetime(6) NOT NULL,
  `lugar` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKipik91dmmrdsjcqm2qfa704kt` (`fecha`),
  UNIQUE KEY `UKhprfpkjfcvyio5en6y4csv5qm` (`lugar`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `reuniones`
--

LOCK TABLES `reuniones` WRITE;
/*!40000 ALTER TABLE `reuniones` DISABLE KEYS */;
INSERT INTO `reuniones` VALUES (1,'2025-10-03 00:00:00.000000','Sala Audiovisual');
/*!40000 ALTER TABLE `reuniones` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `roles`
--

DROP TABLE IF EXISTS `roles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `roles` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `nombre_rol` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK7odo9mpa3aq06bh7o6ri3v5ue` (`nombre_rol`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `roles`
--

LOCK TABLES `roles` WRITE;
/*!40000 ALTER TABLE `roles` DISABLE KEYS */;
INSERT INTO `roles` VALUES (3,'ADMINISTRADOR'),(2,'DIRECTOR(A)');
/*!40000 ALTER TABLE `roles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `solicitudes`
--

DROP TABLE IF EXISTS `solicitudes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `solicitudes` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `asunto` varchar(255) NOT NULL,
  `descripcion_sol` varchar(255) NOT NULL,
  `estado_sol` varchar(255) NOT NULL,
  `fecha_creacion` datetime(6) NOT NULL,
  `folio` varchar(255) NOT NULL,
  `alumno_id` bigint NOT NULL,
  `motivos_academicos` varchar(255) DEFAULT NULL,
  `motivos_personales` varchar(255) DEFAULT NULL,
  `otros_motivos` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKnmhl75rxmbk0ty7gt6hgn7r26` (`folio`),
  KEY `FKchblywxqsbd2pwufrtgd872gj` (`alumno_id`),
  CONSTRAINT `FKchblywxqsbd2pwufrtgd872gj` FOREIGN KEY (`alumno_id`) REFERENCES `alumnos` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `solicitudes`
--

LOCK TABLES `solicitudes` WRITE;
/*!40000 ALTER TABLE `solicitudes` DISABLE KEYS */;
INSERT INTO `solicitudes` VALUES (1,'Solicitud de revisión de calificaciones','Solicito revisión de calificación en la materia de Matemáticas','RECHAZADA','2025-09-25 04:05:33.023000','SOL-2024-001',1,'Irregularidades en la listaa','Me atrasaría en mi reticula si repruebo la materia',NULL),(2,'Solicitud de revisión de calificaciones','Solicito revisión de calificación en la materia de Matemáticas','APROBADA','2025-09-25 17:50:13.963000','SOL-2024-002',4,NULL,NULL,NULL),(4,'Solicitud llevar materia extra','Solicito llevar una materia extra en mi horario','RECHAZADA','2025-09-30 18:54:41.035000','SOL-2024-003',5,NULL,'Necesito mi titulo para un trabajo',''),(5,'Solicitud llevar materia extra','Solicito llevar una materia extra en mi horario','RECHAZADA','2025-10-01 01:48:34.552000','SOL-2024-004',5,NULL,'Necesito mi titulo para un trabajo',''),(6,'Llevar materia extemporanea en verano','Llevar la materia de Sistemas Operativos en Verano, con demás compañeros','PENDIENTE','2025-10-03 00:55:02.204000','SOL-2024-005',4,'No atrasarme en mi avance curricular','Situación familiar - económica,',''),(7,'solicitud de semestre 13','agote mis semestres reglamentarios y solicito la extension de semestre 13 ´para cursar las asignturas que me faltan con RP','PENDIENTE','2025-10-03 10:17:22.866000','SOL-20251003-799',6,'Soy mal alumno academicamente','',''),(8,'Llevar materia extemporanea en verano','mnasbdmdmbsmnbdnfmdfn,mn','PENDIENTE','2025-10-06 12:35:46.242000','SOL-20251006-159',1,'smjndsmnndm,nsd,n','aaaaaaaaaaaa','');
/*!40000 ALTER TABLE `solicitudes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `usuarios`
--

DROP TABLE IF EXISTS `usuarios`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuarios` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `contrasenia` varchar(255) NOT NULL,
  `correo` varchar(150) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKcdmw5hxlfj78uf4997i3qyyw5` (`correo`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuarios`
--

LOCK TABLES `usuarios` WRITE;
/*!40000 ALTER TABLE `usuarios` DISABLE KEYS */;
INSERT INTO `usuarios` VALUES (1,'nueva_contraseña','nuevo@correo.com'),(2,'miclaveSegura1234','L20520359@chilpancingo.tecnm.mx'),(4,'12345Seguro!','juan.perez@comite.com'),(6,'12345','jose.lopez@comite.com'),(8,'123456','L20520335@chilpancingo.tecnm.mx'),(9,'123456789','L20520345@chilpancingo.tecnm.mx'),(10,'12345678','L20520380@chilpancingo.tecnm.mx'),(11,'1234567','L12345678@chilpancingo.tecnm.mx');
/*!40000 ALTER TABLE `usuarios` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-12-14  5:14:50
