import { createContext, useState, ReactNode, useEffect } from "react";

interface ContactSubmission {
  id: number; // Identificador único del mensaje.
  nombre: string; // Nombre de quien envió el mensaje.
  correo: string; // Correo electrónico del remitente.
  categoria: string; // Categoría del mensaje (ej: queja, sugerencia).
  mensaje: string; // Contenido del mensaje.
  fecha: string; // Fecha y hora cuando se envió el mensaje.
}

interface ContactContextType {
  submissions: ContactSubmission[]; // Lista de mensajes de contacto.
  addSubmission: (submission: Omit<ContactSubmission, 'id' | 'fecha'>) => void; // Agrega un mensaje (sin ID ni fecha, se generan automáticamente).
  removeSubmission: (id: number) => void; // Elimina un mensaje por su ID.
}

export const ContactContext = createContext<ContactContextType>({
  submissions: [], // Lista vacía por defecto.
  addSubmission: () => {}, // Función vacía por defecto.
  removeSubmission: () => {}, // Función vacía por defecto.
});

export const ContactProvider = ({ children }: { children: ReactNode }) => {
  const [submissions, setSubmissions] = useState<ContactSubmission[]>(() => {
    const saved = localStorage.getItem('contactSubmissions'); // Busca mensajes guardados en el navegador.
    return saved ? JSON.parse(saved) : []; // Si hay guardados, los usa; si no, lista vacía.
  });

  useEffect(() => {
    localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
  }, [submissions]);

  const addSubmission = (submission: Omit<ContactSubmission, 'id' | 'fecha'>) => {
    const newSubmission: ContactSubmission = {
      ...submission, // Copia toda la información del mensaje.
      id: Date.now(), // Genera un ID único usando la fecha actual en milisegundos.
      fecha: new Date().toLocaleString(), // Genera la fecha y hora actual en formato legible.
    };
    setSubmissions(prev => [...prev, newSubmission]); // Agrega el nuevo mensaje a la lista.
  };

  const removeSubmission = (id: number) => {
    setSubmissions(prev => prev.filter(s => s.id !== id)); // Filtra la lista, quitando el mensaje con ese ID.
  };

  return (
    <ContactContext.Provider value={{ submissions, addSubmission, removeSubmission }}>
      {children} {/* Los componentes hijos van aquí. */}
    </ContactContext.Provider>
  );
};
