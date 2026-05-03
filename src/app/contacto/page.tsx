export default function Contacto() {
  return (
    <main className="pt-32">
      <section id="contacto">
        <h2 className="section-title">Ponte en <span>Contacto</span></h2>
        <div className="contact-container text-center">
          <p className="text-xl mb-8">¿Tienes dudas o necesitas un presupuesto a medida?</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
            <div>
              <h3 className="text-accent mb-4">Información</h3>
              <p className="mb-2">📍 Calle Falsa 123, Madrid</p>
              <p className="mb-2">📞 +34 900 000 000</p>
              <p className="mb-2">✉️ info@aulapremium.es</p>
            </div>
            <div>
              <h3 className="text-accent mb-4">Horario</h3>
              <p className="mb-2">Lunes a Viernes: 08:00 - 21:00</p>
              <p className="mb-2">Sábados: 09:00 - 14:00</p>
              <p className="mb-2">Domingos: Cerrado</p>
            </div>
          </div>
          <div className="mt-12 pt-12 border-t border-slate-700">
             <button className="btn">Enviar un Mensaje</button>
          </div>
        </div>
      </section>
    </main>
  );
}
