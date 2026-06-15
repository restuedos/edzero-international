import { forwardRef, memo, useMemo } from 'react';
import {
  useComposedRefs,
  Field,
  SingleSelect,
  SingleSelectOption,
} from '@strapi/design-system';
import { useField, useFocusInputField } from '@strapi/admin/strapi-admin';
import { useIntl } from 'react-intl';
import { unstable_useContentManagerContext } from '@strapi/content-manager/strapi-admin';

import { resolveEnumerationLabel } from './labelConfig';
import { useEnumerationLabelLocale } from './useEnumerationLabelLocale';

type EnumerationAttribute = {
  enum?: string[];
  pluginOptions?: {
    i18n?: {
      localized?: boolean;
    };
  };
};

type LocalizedEnumerationInputProps = {
  name: string;
  required?: boolean;
  label?: string;
  hint?: string;
  labelAction?: React.ReactNode;
  disabled?: boolean;
  attribute?: EnumerationAttribute;
};

const LocalizedEnumerationInput = forwardRef<HTMLButtonElement, LocalizedEnumerationInputProps>(
  ({ name, required, label, hint, labelAction, disabled, attribute, ...props }, ref) => {
    const { formatMessage } = useIntl();
    const { model } = unstable_useContentManagerContext();
    const labelLocale = useEnumerationLabelLocale(attribute);
    const field = useField(name);
    const fieldRef = useFocusInputField(name);
    const composedRefs = useComposedRefs(ref, fieldRef);

    const attributeName = name.split('.').pop() ?? name;
    const enumValues = attribute?.enum ?? [];

    const options = useMemo(
      () =>
        enumValues.map((value) => ({
          value,
          label: resolveEnumerationLabel(model, attributeName, value, labelLocale),
        })),
      [attributeName, enumValues, labelLocale, model],
    );

    return (
      <Field.Root error={field.error} name={name} hint={hint} required={required}>
        <Field.Label action={labelAction}>{label}</Field.Label>
        <SingleSelect
          ref={composedRefs}
          onChange={(value) => {
            field.onChange(name, value === '' ? null : value);
          }}
          value={field.value ?? ''}
          disabled={disabled}
          {...props}
        >
          <SingleSelectOption value="" disabled={required} hidden={required}>
            {formatMessage({
              id: 'components.InputSelect.option.placeholder',
              defaultMessage: 'Choose here',
            })}
          </SingleSelectOption>
          {options.map(({ value, label: optionLabel }) => (
            <SingleSelectOption key={value} value={value}>
              {optionLabel}
            </SingleSelectOption>
          ))}
        </SingleSelect>
        <Field.Hint />
        <Field.Error />
      </Field.Root>
    );
  },
);

LocalizedEnumerationInput.displayName = 'LocalizedEnumerationInput';

export const MemoizedLocalizedEnumerationInput = memo(LocalizedEnumerationInput);
