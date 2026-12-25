import Ajv from 'ajv';
import type { AnySchema } from 'ajv';

export class SchemaValidator {
    static validate(schema: AnySchema, data: unknown): void {
        const ajv = new Ajv({ allErrors: true });
        const validate = ajv.compile(schema);

        if (!validate(data)) {
            const message = (validate.errors || [])
                .map(error => `${error.instancePath || '<root>'} ${error.message}`)
                .join('; ');
            throw new Error(`JSON schema validation failed: ${message}`);
        }
    }
}
