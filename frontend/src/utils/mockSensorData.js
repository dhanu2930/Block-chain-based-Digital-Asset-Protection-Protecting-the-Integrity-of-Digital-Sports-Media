export const generateMockSensorData = () => {
  // Generate random GPS coordinates (e.g., somewhere in a stadium)
  const lat = (Math.random() * (90 - (-90)) + (-90)).toFixed(6);
  const lon = (Math.random() * (180 - (-180)) + (-180)).toFixed(6);
  
  // Random camera ID
  const deviceId = 'CAM-DSLR-' + Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  
  return {
    gpsLocation: `${lat}, ${lon}`,
    deviceId
  };
};
