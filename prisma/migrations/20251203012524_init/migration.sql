-- CreateTable
CREATE TABLE `Usuario` (
    `usuarioId` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `passwordHash` VARCHAR(191) NOT NULL,
    `rol` ENUM('ADMIN', 'VENTANILLA', 'KIOSKO', 'TV') NOT NULL DEFAULT 'KIOSKO',
    `activo` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Usuario_email_key`(`email`),
    PRIMARY KEY (`usuarioId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Ventanilla` (
    `ventanillaId` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(191) NOT NULL,
    `estado` ENUM('ACTIVA', 'INACTIVA') NOT NULL DEFAULT 'ACTIVA',
    `activo` BOOLEAN NOT NULL DEFAULT true,
    `usuarioId` INTEGER NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Ventanilla_usuarioId_key`(`usuarioId`),
    PRIMARY KEY (`ventanillaId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Gestion` (
    `gestionId` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(191) NOT NULL,
    `estado` ENUM('ACTIVA', 'INACTIVA') NOT NULL DEFAULT 'ACTIVA',
    `activo` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`gestionId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `VentanillaGestion` (
    `ventanillaId` INTEGER NOT NULL,
    `gestionId` INTEGER NOT NULL,
    `activo` BOOLEAN NOT NULL DEFAULT true,

    PRIMARY KEY (`ventanillaId`, `gestionId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Turno` (
    `turnoId` INTEGER NOT NULL AUTO_INCREMENT,
    `codigo` VARCHAR(191) NOT NULL,
    `estado` ENUM('PENDIENTE', 'LLAMANDO', 'ATENDIENDO', 'FINALIZADO', 'CANCELADO', 'REASIGNADO') NOT NULL DEFAULT 'PENDIENTE',
    `gestionId` INTEGER NOT NULL,
    `ventanillaId` INTEGER NULL,
    `atendidoPorId` INTEGER NULL,
    `reasignado` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`turnoId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `HistorialReasignacion` (
    `historialId` INTEGER NOT NULL AUTO_INCREMENT,
    `turnoId` INTEGER NOT NULL,
    `desdeVentanillaId` INTEGER NULL,
    `haciaVentanillaId` INTEGER NOT NULL,
    `supervisorId` INTEGER NOT NULL,
    `fecha` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`historialId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Ventanilla` ADD CONSTRAINT `fk_ventanilla_usuario` FOREIGN KEY (`usuarioId`) REFERENCES `Usuario`(`usuarioId`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `VentanillaGestion` ADD CONSTRAINT `fk_vg_ventanilla` FOREIGN KEY (`ventanillaId`) REFERENCES `Ventanilla`(`ventanillaId`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `VentanillaGestion` ADD CONSTRAINT `fk_vg_gestion` FOREIGN KEY (`gestionId`) REFERENCES `Gestion`(`gestionId`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Turno` ADD CONSTRAINT `fk_turno_gestion` FOREIGN KEY (`gestionId`) REFERENCES `Gestion`(`gestionId`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Turno` ADD CONSTRAINT `fk_turno_ventanilla` FOREIGN KEY (`ventanillaId`) REFERENCES `Ventanilla`(`ventanillaId`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Turno` ADD CONSTRAINT `fk_turno_usuario` FOREIGN KEY (`atendidoPorId`) REFERENCES `Usuario`(`usuarioId`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `HistorialReasignacion` ADD CONSTRAINT `fk_hist_turno` FOREIGN KEY (`turnoId`) REFERENCES `Turno`(`turnoId`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `HistorialReasignacion` ADD CONSTRAINT `fk_hist_desde` FOREIGN KEY (`desdeVentanillaId`) REFERENCES `Ventanilla`(`ventanillaId`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `HistorialReasignacion` ADD CONSTRAINT `fk_hist_hacia` FOREIGN KEY (`haciaVentanillaId`) REFERENCES `Ventanilla`(`ventanillaId`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `HistorialReasignacion` ADD CONSTRAINT `fk_hist_supervisor` FOREIGN KEY (`supervisorId`) REFERENCES `Usuario`(`usuarioId`) ON DELETE RESTRICT ON UPDATE CASCADE;
