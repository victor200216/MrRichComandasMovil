/**
 * Comandas Mr. Rich — reemplaza la libreta de papel del mesero.
 * Todo se guarda en este celular (localStorage). No se envía nada a cocina, caja ni administración.
 */
(function () {
    'use strict';
    const $ = id => document.getElementById(id);
    const CLAVE = 'mrrich_comandas_v1';
    const NUM_MESAS = 12;
    const VISTAS = ['vInicio', 'vMesas', 'vProductos', 'vDetalle'];

    const fmt = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });
    const plata = n => fmt.format(Number(n) || 0);
    const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const hora = iso => new Date(iso).toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit' });
    const producto = id => MENU.productos.find(p => p.id === id);

    // ─── Almacenamiento ─────────────────────────────────────────────
    function leer() {
        try { return JSON.parse(localStorage.getItem(CLAVE)) || []; } catch (_) { return []; }
    }
    function guardar(lista) { localStorage.setItem(CLAVE, JSON.stringify(lista)); }
    let comandas = leer();

    function siguienteNumero() {
        const hoy = new Date().toDateString();
        const deHoy = comandas.filter(c => new Date(c.creado).toDateString() === hoy);
        return deHoy.reduce((m, c) => Math.max(m, c.numero), 0) + 1;
    }

    // ─── Estado de la pantalla ──────────────────────────────────────
    let vistaActual = 'vInicio';
    let filtro = 'Pendiente';
    let destino = null;            // { mesa: número } o { mesa: null } (para llevar)
    let editandoId = null;         // id de la comanda que se está cambiando
    let detalleId = null;
    let categoria = MENU.categorias[0].id;
    const carrito = new Map();     // id producto -> { cant, nota }

    function mostrar(v) {
        vistaActual = v;
        VISTAS.forEach(x => $(x).classList.toggle('oculto', x !== v));
        $('btnAtras').classList.toggle('oculto', v === 'vInicio');
        $('pie').classList.toggle('oculto', v !== 'vProductos' || carrito.size === 0);
        const titulos = {
            vInicio: 'Comandas Mr. Rich',
            vMesas: 'Nuevo pedido',
            vProductos: textoDestino(destino) + (editandoId ? ' · cambiar' : ''),
            vDetalle: detalleId ? tituloComanda(comandas.find(c => c.id === detalleId)) : ''
        };
        $('titulo').textContent = titulos[v];
        window.scrollTo(0, 0);
    }

    let avisoT;
    function aviso(t) {
        $('aviso').textContent = t;
        $('aviso').classList.remove('oculto');
        clearTimeout(avisoT);
        avisoT = setTimeout(() => $('aviso').classList.add('oculto'), 2200);
    }

    const textoDestino = d => (d && d.mesa ? `Mesa ${d.mesa}` : 'Para llevar');
    const tituloComanda = c => (c ? `${textoDestino(c)} · #${c.numero}` : '');
    const totalDe = items => items.reduce((s, i) => s + i.cant * i.precio, 0);
    const unidadesDe = items => items.reduce((s, i) => s + i.cant, 0);

    // ─── Inicio ─────────────────────────────────────────────────────
    function pintarInicio() {
        const lista = comandas.filter(c => c.estado === filtro).sort((a, b) =>
            filtro === 'Pendiente' ? a.creado.localeCompare(b.creado) : b.creado.localeCompare(a.creado));
        $('listaComandas').innerHTML = lista.length ? lista.map(c => `
            <button type="button" class="comanda ${c.estado === 'Entregado' ? 'entregado' : ''}" data-id="${c.id}">
                <div class="fila"><span class="donde">${esc(textoDestino(c))}</span>
                    <span class="estado ${c.estado === 'Entregado' ? 'entregado' : ''}">${c.estado}</span></div>
                <div class="meta">#${c.numero} · ${hora(c.creado)} · ${unidadesDe(c.items)} producto(s) · ${plata(totalDe(c.items))}</div>
            </button>`).join('')
            : `<p class="vacio">${filtro === 'Pendiente'
                ? 'No hay pedidos pendientes.<br>Toque «Nuevo pedido» para tomar uno.'
                : 'Todavía no hay pedidos entregados.'}</p>`;
        $('btnLimpiar').classList.toggle('oculto', filtro !== 'Entregado' || !lista.length);
    }

    document.querySelector('.pestanas').addEventListener('click', e => {
        const b = e.target.closest('.pestana');
        if (!b) return;
        filtro = b.dataset.filtro;
        document.querySelectorAll('.pestana').forEach(p => p.classList.toggle('activa', p === b));
        pintarInicio();
    });

    $('listaComandas').addEventListener('click', e => {
        const b = e.target.closest('.comanda');
        if (b) abrirDetalle(b.dataset.id);
    });

    $('btnLimpiar').addEventListener('click', () => {
        if (!confirm('¿Borrar todos los pedidos entregados de este celular?')) return;
        comandas = comandas.filter(c => c.estado !== 'Entregado');
        guardar(comandas);
        pintarInicio();
        aviso('Pedidos entregados borrados');
    });

    $('btnNuevo').addEventListener('click', () => {
        editandoId = null;
        pintarMesas();
        mostrar('vMesas');
    });

    // ─── Mesas ──────────────────────────────────────────────────────
    function pintarMesas() {
        const ocupadas = new Set(comandas.filter(c => c.estado === 'Pendiente' && c.mesa).map(c => c.mesa));
        let html = '';
        for (let n = 1; n <= NUM_MESAS; n++) {
            const con = ocupadas.has(n);
            html += `<button type="button" class="mesa ${con ? 'con-pedido' : ''}" data-mesa="${n}">
                <b>${n}</b><span>${con ? 'Con pedido' : 'Libre'}</span></button>`;
        }
        $('mesas').innerHTML = html;
    }

    $('mesas').addEventListener('click', e => {
        const b = e.target.closest('.mesa');
        if (b) empezar({ mesa: Number(b.dataset.mesa) });
    });
    $('btnLlevar').addEventListener('click', () => empezar({ mesa: null }));

    function empezar(d, items = []) {
        destino = d;
        carrito.clear();
        items.forEach(i => carrito.set(i.id, { cant: i.cant, nota: i.nota || '' }));
        categoria = MENU.categorias[0].id;
        pintarCategorias();
        pintarProductos();
        actualizarPie();
        mostrar('vProductos');
    }

    // ─── Productos ──────────────────────────────────────────────────
    function pintarCategorias() {
        $('categorias').innerHTML = MENU.categorias.map(c =>
            `<button type="button" class="chip ${c.id === categoria ? 'activo' : ''}" data-id="${c.id}">${esc(c.nombre)}</button>`).join('');
    }

    $('categorias').addEventListener('click', e => {
        const b = e.target.closest('.chip');
        if (!b) return;
        categoria = Number(b.dataset.id);
        pintarCategorias();
        pintarProductos();
        b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    });

    function pintarProductos() {
        $('productos').innerHTML = MENU.productos.filter(p => p.cat === categoria).map(p => {
            const it = carrito.get(p.id);
            const cant = it ? it.cant : 0;
            return `<div class="producto ${cant ? 'elegido' : ''}" data-id="${p.id}">
                <div class="info"><div class="nombre">${esc(p.nombre)}</div><div class="precio">${plata(p.precio)}</div></div>
                <div class="contador">
                    ${cant ? `<button type="button" class="menos" data-d="-1" aria-label="Quitar uno">−</button><output>${cant}</output>` : ''}
                    <button type="button" class="mas" data-d="1" aria-label="Agregar uno">+</button>
                </div></div>`;
        }).join('');
    }

    $('productos').addEventListener('click', e => {
        const b = e.target.closest('button[data-d]');
        if (!b) return;
        const id = Number(b.closest('.producto').dataset.id);
        const it = carrito.get(id) || { cant: 0, nota: '' };
        it.cant += Number(b.dataset.d);
        if (it.cant <= 0) carrito.delete(id); else carrito.set(id, it);
        pintarProductos();
        actualizarPie();
    });

    function itemsDelCarrito() {
        return [...carrito].map(([id, it]) => {
            const p = producto(id);
            return { id, nombre: p.nombre, precio: p.precio, cant: it.cant, nota: it.nota };
        });
    }

    function actualizarPie() {
        const items = itemsDelCarrito();
        $('pie').classList.toggle('oculto', vistaActual !== 'vProductos' || !items.length);
        $('pieCant').textContent = `Ver pedido (${unidadesDe(items)})`;
        $('pieTotal').textContent = plata(totalDe(items));
    }

    // ─── Resumen y guardado ─────────────────────────────────────────
    $('btnResumen').addEventListener('click', () => {
        const items = itemsDelCarrito();
        $('resSub').textContent = `${textoDestino(destino)} · ${unidadesDe(items)} producto(s)`;
        $('resLineas').innerHTML = items.map(i => `<div class="linea">
            <div class="fila"><span>${i.cant} × ${esc(i.nombre)}</span><span>${plata(i.cant * i.precio)}</span></div>
            <input type="text" data-id="${i.id}" maxlength="120" placeholder="Nota (ej.: sin cebolla)" value="${esc(i.nota)}">
        </div>`).join('');
        $('resTotal').textContent = plata(totalDe(items));
        $('btnGuardar').textContent = editandoId ? 'Guardar cambios' : 'Guardar pedido';
        $('modal').classList.remove('oculto');
    });

    function leerNotas() {
        $('resLineas').querySelectorAll('input[data-id]').forEach(inp => {
            const it = carrito.get(Number(inp.dataset.id));
            if (it) it.nota = inp.value.trim();
        });
    }

    $('btnSeguir').addEventListener('click', () => { leerNotas(); $('modal').classList.add('oculto'); });
    $('modal').addEventListener('click', e => { if (e.target === $('modal')) { leerNotas(); $('modal').classList.add('oculto'); } });

    $('btnGuardar').addEventListener('click', () => {
        leerNotas();
        const items = itemsDelCarrito();
        if (!items.length) return;
        if (editandoId) {
            const c = comandas.find(x => x.id === editandoId);
            c.items = items;
            c.editado = new Date().toISOString();
        } else {
            comandas.push({
                id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
                numero: siguienteNumero(),
                mesa: destino.mesa,
                items,
                estado: 'Pendiente',
                creado: new Date().toISOString()
            });
        }
        guardar(comandas);
        $('modal').classList.add('oculto');
        const eraEdicion = !!editandoId;
        carrito.clear();
        editandoId = null;
        filtro = 'Pendiente';
        document.querySelectorAll('.pestana').forEach(p => p.classList.toggle('activa', p.dataset.filtro === 'Pendiente'));
        pintarInicio();
        mostrar('vInicio');
        aviso(eraEdicion ? 'Pedido actualizado' : `Pedido guardado · ${textoDestino(destino)}`);
        if (navigator.vibrate) navigator.vibrate(60);
    });

    // ─── Detalle ────────────────────────────────────────────────────
    function abrirDetalle(id) {
        const c = comandas.find(x => x.id === id);
        if (!c) return;
        detalleId = id;
        $('detalleLineas').innerHTML = `<p class="sub" style="color:var(--gris);margin:12px 0 4px">
            Tomado a las ${hora(c.creado)} · ${c.estado}</p>` + c.items.map(i => `<div class="linea">
            <div class="fila"><span>${i.cant} × ${esc(i.nombre)}</span><span>${plata(i.cant * i.precio)}</span></div>
            ${i.nota ? `<div class="nota">Nota: ${esc(i.nota)}</div>` : ''}</div>`).join('');
        $('detalleTotal').textContent = plata(totalDe(c.items));
        const pendiente = c.estado === 'Pendiente';
        $('btnEntregado').textContent = pendiente ? 'Marcar como entregado' : 'Volver a pendiente';
        $('btnEntregado').classList.toggle('btn-verde', pendiente);
        $('btnAgregar').classList.toggle('oculto', !pendiente);
        mostrar('vDetalle');
    }

    $('btnEntregado').addEventListener('click', () => {
        const c = comandas.find(x => x.id === detalleId);
        c.estado = c.estado === 'Pendiente' ? 'Entregado' : 'Pendiente';
        guardar(comandas);
        pintarInicio();
        mostrar('vInicio');
        aviso(c.estado === 'Entregado' ? 'Marcado como entregado' : 'Vuelve a pendientes');
    });

    $('btnAgregar').addEventListener('click', () => {
        const c = comandas.find(x => x.id === detalleId);
        editandoId = c.id;
        empezar({ mesa: c.mesa }, c.items);
    });

    $('btnEliminar').addEventListener('click', () => {
        if (!confirm('¿Eliminar este pedido? No se puede deshacer.')) return;
        comandas = comandas.filter(x => x.id !== detalleId);
        guardar(comandas);
        pintarInicio();
        mostrar('vInicio');
        aviso('Pedido eliminado');
    });

    // ─── Navegación hacia atrás ─────────────────────────────────────
    $('btnAtras').addEventListener('click', () => {
        if (vistaActual === 'vProductos') {
            if (carrito.size && !confirm(editandoId ? '¿Salir sin guardar los cambios?' : '¿Descartar este pedido?')) return;
            carrito.clear();
            if (editandoId) { const id = editandoId; editandoId = null; abrirDetalle(id); return; }
            pintarMesas();
            mostrar('vMesas');
            return;
        }
        pintarInicio();
        mostrar('vInicio');
    });

    pintarInicio();
    mostrar('vInicio');

    // Funciona sin internet una vez instalada
    if ('serviceWorker' in navigator && location.protocol !== 'file:') {
        navigator.serviceWorker.register('sw.js').catch(() => {});
    }
})();
