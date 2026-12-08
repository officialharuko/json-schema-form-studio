# JSON Schema Form Studio Architecture

1. **Schema Parser (`useMemo`)**: Parses the live JSON Schema string safely, catching syntax errors before rendering form controls.
2. **Control Renderer**: Maps `string`, `enum`, `number`, and `boolean` property definitions into controlled React inputs.
3. **Validator**: Evaluates `required` fields and numeric bounds (`minimum`, `maximum`) on every keystroke and updates the status pill and live JSON output.
