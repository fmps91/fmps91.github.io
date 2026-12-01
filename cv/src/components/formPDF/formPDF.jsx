import { useState } from 'react';
import './formPDF.css';

const alignOptions = ['left', 'right', 'center'];
import { defaultOptions, saveConfig } from '../../utils/local';


export default function formPDF() {
  const [options, setOptions] = useState(defaultOptions);
  const [message, setMessage] = useState('');

  // Manejo del cambio en los inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setOptions((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();



    // Validación básica
    if (!options['fileName'].trim()) {
      setMessage('⚠️ El nombre del archivo es obligatorio');
      return;
    }

    // Convertir el selector CSS a elemento DOM
    const element = document.querySelector(options.elementSelector) || document.body;

    // Aquí puedes procesar los datos (API, descarga, etc.)
    console.log('Datos enviados:', {
      fileName: options['fileName'],
      elementSelector: options.elementSelector,
      pageNumber: options.pageNumber,
      element: element,
      quality: options['quality'],
      alignOption: options['alignOption'],
    });

    setMessage(`✅ Configuración guardada para "${options['fileName']}"`);

    
    saveConfig(options);
  };

  const handleReset = () => {
    setOptions(defaultOptions);
    setMessage('');
  };

  return (
    <div className="form-container">
      <h2>Configuración de exportación</h2>

      <form onSubmit={handleSubmit} className="form">
        {/* Nombre del archivo */}
        <div className="form-group">
          <label htmlFor="fileName">Nombre del archivo</label>
          <input
            id="fileName"
            name="fileName"
            type="text"
            value={options.fileName}
            onChange={handleChange}
            placeholder="ej: reporte-2024"
            required
          />
        </div>

        {/* Elemento a exportar */}
        <div className="form-group">
          <label htmlFor="elementSelector">Selector CSS del elemento</label>
          <input
            id="elementSelector"
            name="elementSelector"
            type="text"
            value={options.elementSelector}
            onChange={handleChange}
            placeholder="ej: body, #mi-id, .mi-clase"
            required
          />
          <small>Usa selectores CSS como: body, #id, .clase, tag</small>
        </div>

        {/* Número de páginas */}
        <div className="form-group">
          <label htmlFor="pageNumber">Número de páginas</label>
          <input
            id="pageNumber"
            name="pageNumber"
            type="number"
            value={options.pageNumber}
            onChange={handleChange}
            min="1"
            max="10"
            step="1"
          />
          <small>El contenido se dividirá automáticamente en este número de páginas</small>
        </div>

        {/* Calidad */}
        <div className="form-group">
          <label htmlFor="quality">Calidad</label>
          <input
            id="quality"
            name="quality"
            type="number"
            value={options.quality}
            onChange={handleChange}
            min="0.1"
            max="1"
            step="0.1"
          />
        </div>

        {/* Alineación */}
        <fieldset className="form-group">
          <legend>Alineación</legend>
          {alignOptions.map((opt) => (
            <label key={opt} className="radio-label">
              <input
                type="radio"
                name="alignOption"
                value={opt}
                checked={options.alignOption === opt}
                onChange={handleChange}
              />
              {opt}
            </label>
          ))}
        </fieldset>

        {/* Botones */}
        <div className="form-actions">
          <button type="submit">Guardar configuración</button>
          <button type="button" onClick={handleReset}>
            Restablecer
          </button>
        </div>

        {message && <p className="message">{message}</p>}
      </form>

      {/* Vista previa en vivo */}
      <div className="preview">
        <h3>Vista previa</h3>
        <pre>{JSON.stringify(options, null, 2)}</pre>
      </div>
    </div>
  );
}