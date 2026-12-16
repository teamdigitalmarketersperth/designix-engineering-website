/**
 * Site configuration. Set FORM_ENDPOINT before launch.
 * The endpoint receives multipart/form-data (fields + files) by POST and should return 2xx JSON.
 * While it is empty the form validates fully but sends nothing, and tells the visitor to call or email instead.
 */
window.DESIGNIX = {
  FORM_ENDPOINT: '',
  MAX_FILE_MB: 25,
  CONTACT_EMAIL: 'designixengineering@outlook.com',
  CONTACT_PHONE: '0491 621 141',
};
