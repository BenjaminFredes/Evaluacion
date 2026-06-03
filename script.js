/* ============================================================
   HealthTech Innovations - Lógica de la maqueta (JS Vanilla)
   Datos ficticios. Sin backend ni dependencias externas.
   ============================================================ */

/* ----------------------------------------------------------
   1. DATOS FICTICIOS
   ---------------------------------------------------------- */

// Pacientes
const pacientes = [
    { nombre: "María González",   edad: 34, estado: "Estable",     medico: "Dra. Rivera" },
    { nombre: "Juan Pérez",       edad: 58, estado: "Crítico",     medico: "Dr. Soto" },
    { nombre: "Camila Torres",    edad: 27, estado: "Estable",     medico: "Dra. Rivera" },
    { nombre: "Pedro Ramírez",    edad: 71, estado: "Observación", medico: "Dr. Mella" },
    { nombre: "Lucía Fernández",  edad: 45, estado: "Estable",     medico: "Dr. Soto" },
    { nombre: "Diego Castro",     edad: 63, estado: "Observación", medico: "Dra. Vega" },
    { nombre: "Valentina Rojas",  edad: 19, estado: "Estable",     medico: "Dr. Mella" },
    { nombre: "Andrés Muñoz",     edad: 52, estado: "Crítico",     medico: "Dra. Vega" }
];

// Monitoreo (signos vitales)
const monitoreo = [
    { paciente: "Juan Pérez",      fc: 112, temp: 38.6, sat: 91, estado: "Crítico" },
    { paciente: "María González",  fc: 76,  temp: 36.5, sat: 98, estado: "Normal" },
    { paciente: "Pedro Ramírez",   fc: 88,  temp: 37.4, sat: 95, estado: "Observación" },
    { paciente: "Andrés Muñoz",    fc: 120, temp: 39.1, sat: 89, estado: "Crítico" },
    { paciente: "Camila Torres",   fc: 70,  temp: 36.7, sat: 99, estado: "Normal" },
    { paciente: "Lucía Fernández", fc: 82,  temp: 36.9, sat: 97, estado: "Normal" }
];

// Citas médicas
const citas = [
    { paciente: "María González",  medico: "Dra. Rivera", fecha: "2026-06-03 09:00", estado: "Confirmada" },
    { paciente: "Juan Pérez",      medico: "Dr. Soto",    fecha: "2026-06-03 10:30", estado: "En espera" },
    { paciente: "Camila Torres",   medico: "Dra. Rivera", fecha: "2026-06-03 11:15", estado: "Confirmada" },
    { paciente: "Pedro Ramírez",   medico: "Dr. Mella",   fecha: "2026-06-03 12:00", estado: "Cancelada" },
    { paciente: "Lucía Fernández", medico: "Dr. Soto",    fecha: "2026-06-03 15:45", estado: "Confirmada" },
    { paciente: "Diego Castro",    medico: "Dra. Vega",   fecha: "2026-06-04 08:30", estado: "En espera" }
];

// Personal médico
const personal = [
    { nombre: "Dra. Ana Rivera",     cargo: "Médico Cardiólogo", turno: "Mañana", estado: "Activo" },
    { nombre: "Dr. Luis Soto",       cargo: "Médico General",    turno: "Tarde",  estado: "Activo" },
    { nombre: "Dr. Carlos Mella",    cargo: "Médico Pediatra",   turno: "Mañana", estado: "Descanso" },
    { nombre: "Dra. Paula Vega",     cargo: "Médico Internista", turno: "Noche",  estado: "Activo" },
    { nombre: "Enf. Sofía Díaz",     cargo: "Enfermera Jefe",    turno: "Mañana", estado: "Activo" },
    { nombre: "Enf. Marco Lagos",    cargo: "Enfermero",         turno: "Tarde",  estado: "Activo" },
    { nombre: "Enf. Karen Salas",    cargo: "Enfermera",         turno: "Noche",  estado: "Descanso" }
];

// Procesos de automatización
const automatizacion = [
    { icon: "🔔", titulo: "Recordatorios automáticos", desc: "Avisos de citas enviados por SMS y correo a los pacientes 24h antes." },
    { icon: "🚨", titulo: "Alertas automáticas",        desc: "Notificación inmediata cuando un signo vital sale del rango normal." },
    { icon: "📋", titulo: "Seguimiento de pacientes",   desc: "Control automático de evolución y registro de tratamientos." },
    { icon: "📨", titulo: "Notificaciones al personal", desc: "Mensajes al equipo médico sobre cambios de turno y urgencias." }
];

// Rendimiento por área (reportes)
const rendimiento = [
    { area: "Urgencias",   valor: 96 },
    { area: "Pediatría",   valor: 88 },
    { area: "Cardiología", valor: 92 },
    { area: "Medicina General", valor: 90 },
    { area: "Enfermería",  valor: 95 }
];

// Datos del gráfico (citas por día)
const citasPorDia = [22, 30, 27, 35, 37, 18, 12];

// Actividad reciente
const actividad = [
    { texto: "Nuevo paciente registrado: Valentina Rojas", tiempo: "Hace 5 min",  color: "#2e9e6b" },
    { texto: "Alerta crítica: Juan Pérez - saturación baja", tiempo: "Hace 12 min", color: "#e0533d" },
    { texto: "Cita confirmada con la Dra. Rivera",          tiempo: "Hace 25 min", color: "#1976d2" },
    { texto: "Dr. Soto inició su turno",                    tiempo: "Hace 40 min", color: "#1976d2" },
    { texto: "Reporte mensual generado correctamente",      tiempo: "Hace 1 hora", color: "#2e9e6b" }
];

/* ----------------------------------------------------------
   2. UTILIDADES DE ESTILO PARA ESTADOS
   ---------------------------------------------------------- */
function badgeClase(estado) {
    switch (estado) {
        case "Estable":
        case "Normal":
        case "Activo":
        case "Confirmada":
            return "badge-green";
        case "Crítico":
        case "Cancelada":
            return "badge-alert";
        case "Observación":
        case "En espera":
            return "badge-blue";
        default:
            return "badge-gray";
    }
}

/* ----------------------------------------------------------
   3. INICIO DE SESIÓN
   ---------------------------------------------------------- */
const loginForm = document.getElementById("login-form");
loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    // Validación simulada: cualquier dato válido entra
    document.getElementById("login-screen").classList.add("hidden");
    document.getElementById("app").classList.remove("hidden");
    renderTodo();
});

// Cerrar sesión
document.getElementById("logout-btn").addEventListener("click", function () {
    document.getElementById("app").classList.add("hidden");
    document.getElementById("login-screen").classList.remove("hidden");
});

/* ----------------------------------------------------------
   4. NAVEGACIÓN ENTRE SECCIONES
   ---------------------------------------------------------- */
const navItems = document.querySelectorAll(".nav-item");
const secciones = document.querySelectorAll(".section");
const titulo = document.getElementById("section-title");
const sidebar = document.querySelector(".sidebar");

navItems.forEach(function (item) {
    item.addEventListener("click", function () {
        const destino = item.getAttribute("data-section");

        // Activar item del menú
        navItems.forEach(i => i.classList.remove("active"));
        item.classList.add("active");

        // Mostrar sección correspondiente
        secciones.forEach(s => s.classList.remove("active"));
        document.getElementById(destino).classList.add("active");

        // Actualizar título
        titulo.textContent = item.textContent.trim();

        // Cerrar menú en móvil
        sidebar.classList.remove("open");
    });
});

// Botón hamburguesa (móvil)
document.getElementById("menu-toggle").addEventListener("click", function () {
    sidebar.classList.toggle("open");
});

/* ----------------------------------------------------------
   5. RENDERIZADO DE CONTENIDO
   ---------------------------------------------------------- */

// Renderiza todo al ingresar
function renderTodo() {
    renderGrafico();
    renderActividad();
    renderPacientes(pacientes);
    renderMonitoreo();
    renderCitas();
    renderPersonal();
    renderAutomatizacion();
    renderReportes();
}

// --- Gráfico de barras ---
function renderGrafico() {
    const chart = document.getElementById("chart");
    const max = Math.max(...citasPorDia);
    chart.innerHTML = "";
    citasPorDia.forEach(function (valor) {
        const altura = (valor / max) * 100;
        const bar = document.createElement("div");
        bar.className = "bar";
        bar.innerHTML = '<span class="bar-value">' + valor + '</span>';
        chart.appendChild(bar);
        // Animación de crecimiento
        setTimeout(() => { bar.style.height = altura + "%"; }, 50);
    });
}

// --- Actividad reciente ---
function renderActividad() {
    const lista = document.getElementById("activity-list");
    lista.innerHTML = "";
    actividad.forEach(function (a) {
        const li = document.createElement("li");
        li.innerHTML =
            '<span class="activity-dot" style="background:' + a.color + '"></span>' +
            '<div><div>' + a.texto + '</div>' +
            '<div class="activity-time">' + a.tiempo + '</div></div>';
        lista.appendChild(li);
    });
}

// --- Tabla de pacientes ---
function renderPacientes(lista) {
    const body = document.getElementById("pacientes-body");
    body.innerHTML = "";
    if (lista.length === 0) {
        body.innerHTML = '<tr><td colspan="5" style="text-align:center;color:#6b7785">Sin resultados</td></tr>';
        return;
    }
    lista.forEach(function (p) {
        const tr = document.createElement("tr");
        tr.innerHTML =
            "<td>" + p.nombre + "</td>" +
            "<td>" + p.edad + " años</td>" +
            '<td><span class="badge ' + badgeClase(p.estado) + '">' + p.estado + "</span></td>" +
            "<td>" + p.medico + "</td>" +
            '<td>' +
                '<button class="btn btn-mini btn-view" onclick="verPaciente(\'' + p.nombre + '\')">Ver</button>' +
                '<button class="btn btn-mini btn-edit" onclick="editarPaciente(\'' + p.nombre + '\')">Editar</button>' +
            "</td>";
        body.appendChild(tr);
    });
}

// Buscador de pacientes
document.getElementById("search-pacientes").addEventListener("input", function (e) {
    const texto = e.target.value.toLowerCase();
    const filtrados = pacientes.filter(p =>
        p.nombre.toLowerCase().includes(texto) ||
        p.medico.toLowerCase().includes(texto)
    );
    renderPacientes(filtrados);
});

// Acciones simuladas de pacientes
function verPaciente(nombre) {
    alert("👁️ Ficha clínica de: " + nombre + "\n\n(Vista simulada - maqueta académica)");
}
function editarPaciente(nombre) {
    alert("✏️ Editando información de: " + nombre + "\n\n(Acción simulada - maqueta académica)");
}

// --- Tarjetas de monitoreo ---
function renderMonitoreo() {
    const grid = document.getElementById("monitoreo-grid");
    grid.innerHTML = "";
    monitoreo.forEach(function (m) {
        const critico = m.estado === "Crítico" ? "critico" : "";
        const card = document.createElement("div");
        card.className = "vital-card " + critico;
        card.innerHTML =
            '<div class="vital-patient">' + m.paciente + '</div>' +
            '<div class="vital-row"><span class="vital-label">💓 Frecuencia cardíaca</span><span class="vital-data">' + m.fc + ' lpm</span></div>' +
            '<div class="vital-row"><span class="vital-label">🌡️ Temperatura</span><span class="vital-data">' + m.temp + ' °C</span></div>' +
            '<div class="vital-row"><span class="vital-label">🫁 Saturación</span><span class="vital-data">' + m.sat + ' %</span></div>' +
            '<div class="vital-state"><span class="badge ' + badgeClase(m.estado) + '">' + m.estado + '</span></div>';
        grid.appendChild(card);
    });
}

// --- Tabla de citas ---
function renderCitas() {
    const body = document.getElementById("citas-body");
    body.innerHTML = "";
    citas.forEach(function (c) {
        const tr = document.createElement("tr");
        tr.innerHTML =
            "<td>" + c.paciente + "</td>" +
            "<td>" + c.medico + "</td>" +
            "<td>" + c.fecha + "</td>" +
            '<td><span class="badge ' + badgeClase(c.estado) + '">' + c.estado + "</span></td>";
        body.appendChild(tr);
    });
}

// Agendar cita (simulado)
function agendarCita() {
    const paciente = prompt("Nombre del paciente:");
    if (!paciente) return;
    const medico = prompt("Médico asignado:") || "Por asignar";
    citas.push({
        paciente: paciente,
        medico: medico,
        fecha: "2026-06-05 16:00",
        estado: "En espera"
    });
    renderCitas();
    alert("✅ Cita agendada correctamente para " + paciente);
}

// --- Tabla de personal ---
function renderPersonal() {
    const body = document.getElementById("personal-body");
    body.innerHTML = "";
    personal.forEach(function (p) {
        const tr = document.createElement("tr");
        tr.innerHTML =
            "<td>" + p.nombre + "</td>" +
            "<td>" + p.cargo + "</td>" +
            "<td>" + p.turno + "</td>" +
            '<td><span class="badge ' + badgeClase(p.estado) + '">' + p.estado + "</span></td>";
        body.appendChild(tr);
    });
}

// --- Tarjetas de automatización ---
function renderAutomatizacion() {
    const grid = document.getElementById("automatizacion-grid");
    grid.innerHTML = "";
    automatizacion.forEach(function (a) {
        const card = document.createElement("div");
        card.className = "auto-card";
        card.innerHTML =
            '<div class="auto-icon">' + a.icon + '</div>' +
            '<div class="auto-title">' + a.titulo + '</div>' +
            '<div class="auto-desc">' + a.desc + '</div>' +
            '<div class="auto-status"><span class="pulse-dot"></span> Activo</div>';
        grid.appendChild(card);
    });
}

// --- Barras de reportes ---
function renderReportes() {
    const cont = document.getElementById("reportes-bars");
    cont.innerHTML = "";
    rendimiento.forEach(function (r) {
        const item = document.createElement("div");
        item.className = "report-bar-item";
        item.innerHTML =
            '<div class="report-bar-head"><span>' + r.area + '</span><strong>' + r.valor + '%</strong></div>' +
            '<div class="report-bar-track"><div class="report-bar-fill" style="width:0%"></div></div>';
        cont.appendChild(item);
        // Animación de llenado
        setTimeout(() => {
            item.querySelector(".report-bar-fill").style.width = r.valor + "%";
        }, 100);
    });
}
