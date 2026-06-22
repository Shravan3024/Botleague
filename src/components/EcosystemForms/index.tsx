import { useState } from 'react';
import { motion } from 'framer-motion';
import { ecosystemForms } from '../../data';

interface FormData {
  name: string;
  location: string;
  email: string;
}

const EcosystemForms: React.FC = () => {
  const [formStates, setFormStates] = useState<FormData[]>(
    ecosystemForms.map(() => ({ name: '', location: '', email: '' }))
  );

  const handleInputChange = (
    formIndex: number,
    field: keyof FormData,
    value: string
  ) => {
    setFormStates((prev) => {
      const updated = [...prev];
      updated[formIndex] = { ...updated[formIndex], [field]: value };
      return updated;
    });
  };

  return (
    <section className="py-20 bg-black">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-orbitron text-2xl sm:text-3xl md:text-4xl font-bold text-white text-center mb-12"
        >
          JOIN THE ECOSYSTEM
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ecosystemForms.map((form, formIndex) => (
            <motion.div
              key={formIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: formIndex * 0.1 }}
              className="bg-card border border-border rounded-lg p-6"
            >
              <h3 className="font-orbitron text-white text-sm font-bold mb-6 tracking-wider">
                {form.title}
              </h3>

              <div className="space-y-4">
                {form.fields.map((field, fieldIndex) => (
                  <input
                    key={fieldIndex}
                    type={field === 'Email' ? 'email' : 'text'}
                    placeholder={field}
                    value={
                      formStates[formIndex][
                        field.toLowerCase() as keyof FormData
                      ]
                    }
                    onChange={(e) =>
                      handleInputChange(
                        formIndex,
                        field.toLowerCase() as keyof FormData,
                        e.target.value
                      )
                    }
                    className="w-full bg-card-dark border border-border rounded px-4 py-3 text-sm font-inter text-white placeholder:text-text-gray/50 focus:outline-none focus:border-primary-red/50 transition-colors duration-300"
                  />
                ))}

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full bg-primary-red hover:bg-primary-red-hover text-white text-sm font-inter font-semibold py-3 rounded transition-colors duration-300 tracking-wider mt-2"
                >
                  SIGN UP
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EcosystemForms;
