
// Opciones por defecto
export const defaultOptions = {
  fileName: 'file',
  elementSelector: 'body',
  pageNumber: 1,
  quality: '0.4',
  alignOption: 'left',
};

export const saveConfig = (config) => {
    localStorage.setItem('cv-config', JSON.stringify(config));
};

export const loadConfig = () => {
    const config = localStorage.getItem('cv-config');
    return config ? JSON.parse(config) : null;
};
