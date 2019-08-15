CREATE DEFINER=`test`@`%` PROCEDURE `spUpdateCliente`(
	IN _IdCliente int (),
	 _IdTipoCliente int,
	 _IdTipoDocumento int,
	 _NroTipoDocumento varchar (255),
	 _RazonSocial varchar (255),
	 _NombreComercial varchar (255)
	 _Nacionalidad VARCHAR(200),
	 _ApellidoPaterno VARCHAR(200),
	 _ApellidoMaterno VARCHAR(200),
	 _PrimerNombre VARCHAR(200),
	 _SegundoNombre VARCHAR(200),
	 _Direccion VARCHAR(200),
	 _Telefono VARCHAR(200),
	 _Celular VARCHAR(200),
	 _CorreoElectronico VARCHAR(200),
	 _PersonaContacto VARCHAR(200),
	 _BuenContribuyente VARCHAR(2),
	 _AgentePercepcion VARCHAR(2),
	 _AgenteRetencion VARCHAR(2),
	 _Prico VARCHAR(2),
	 _DAOT VARCHAR(2),
	 _CIIU VARCHAR(6),
	 _IdTipoAnexo INT,
	 _IdTipoMoneda INT,
	 _LineaCredito DECIMAL(10,0),
	 _FormaPago VARCHAR(2),
	 _IdEstadoSunat INT,
	 _Situacion VARCHAR(20),
	 _PuntoLlegada VARCHAR(200),
	 _CodPais VARCHAR(20),
	 _Ubigeo VARCHAR(6),
	 _IdEmpresa INT
)
BEGIN
/* **********************************************************************************************
    Autor: Luis
    Fecha Creacion: 09-08-2019
    Descripción: Actualiza los datos generrales de un Cliente
*************************************************************************************************/
	UPDATE Clientes 
	SET 
	Clientes.IdTipoCliente=_IdTipoCliente,
	Clientes.IdTipoDocumento=_IdTipoDocumento,
	Clientes.NroTipoDocumento=_NroTipoDocumento,
	Clientes.RazonSocial=_RazonSocial,
	Clientes.NombreComercial=_NombreComercial,
	Clientes.Nacionalidad=_Nacionalidad,
	Clientes.ApellidoPaterno=_ApellidoPaterno,
	Clientes.ApellidoMaterno=_ApellidoMaterno,
	Clientes.PrimerNombre=_PrimerNombre,
	Clientes.SegundoNombre=_SegundoNombre,
	Clientes.Direccion=_Direccion,
	Clientes.Telefono=_Telefono,
	Clientes.Celular =_Celular,
	Clientes.CorreoElectronico =_CorreoElectronico,
	Clientes.PersonaContacto =_PersonaContacto,
	Clientes.BuenContribuyente =_BuenContribuyente,
	Clientes.AgentePercepcion =_AgentePercepcion,
	Clientes.AgenteRetencion =_AgenteRetencion,
	Clientes.Prico =_Prico,
	Clientes.DAOT =_DAOT,
	Clientes.CIIU =_CIIU,
	Clientes.IdTipoAnexo =_IdTipoAnexo,
	Clientes.IdTipoMoneda =_IdTipoMoneda,
	Clientes.LineaCredito =_LineaCredito,
	Clientes.FormaPago =_FormaPago,
	Clientes.IdEstadoSunat =_IdEstadoSunat,
	Clientes.Situacion =_Situacion,
	Clientes.PuntoLlegada =_PuntoLlegada,
	Clientes.CodPais =_CodPais,
	Clientes.Ubigeo =_Ubigeo,
	Clientes.IdEmpresa =_IdEmpresa
	WHERE Clientes.IdCliente = _IdCliente;

END