import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslation } from 'react-i18next';
import { CheckCircle2, Loader2, MessageCircle, RotateCcw } from 'lucide-react';
import { HDBA_INSTITUTION, MEDICAL_SERVICES } from '../data/hdbaData';

interface AppointmentFormData {
  fullName: string;
  phone: string;
  serviceId: string;
  preferredDay: string;
  reason?: string;
}

export function AppointmentForm() {
  const { t, i18n } = useTranslation();
  const isFr = i18n.language !== 'en';
  const [submittedData, setSubmittedData] = useState<AppointmentFormData | null>(null);

  const schema = useMemo(
    () =>
      z.object({
        fullName: z
          .string()
          .trim()
          .min(
            3,
            isFr
              ? 'Veuillez indiquer votre nom complet (3 caractères min.).'
              : 'Please enter your full name (at least 3 characters).'
          ),
        phone: z
          .string()
          .trim()
          .regex(
            /^[+\d\s-]{8,18}$/,
            isFr
              ? 'Numéro de téléphone invalide (ex. 677 00 00 00).'
              : 'Invalid phone number (e.g. 677 00 00 00).'
          ),
        serviceId: z.string().min(1, isFr ? 'Veuillez choisir une spécialité.' : 'Please choose a specialty.'),
        preferredDay: z.string().min(1, isFr ? 'Veuillez choisir un jour souhaité.' : 'Please select a preferred day.'),
        reason: z.string().max(400, isFr ? 'Maximum 400 caractères.' : 'Maximum 400 characters.').optional(),
      }),
    [isFr]
  );

  const dayOptions = useMemo(
    () =>
      isFr
        ? ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi']
        : ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    [isFr]
  );

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: '',
      phone: '',
      serviceId: 'cardiologie',
      preferredDay: dayOptions[0],
      reason: '',
    },
  });

  useEffect(() => {
    setValue('preferredDay', dayOptions[0]);
  }, [dayOptions, setValue]);

  const onSubmit = async (data: AppointmentFormData) => {
    await new Promise((resolve) => setTimeout(resolve, 350));
    setSubmittedData(data);
  };

  const selectedService = MEDICAL_SERVICES.find((s) => s.id === submittedData?.serviceId);
  const whatsappMessage = submittedData
    ? encodeURIComponent(
        isFr
          ? `Bonjour HDBA, demande d'orientation / rendez-vous :\nPatient : ${submittedData.fullName}\nTéléphone : ${submittedData.phone}\nSpécialité : ${
              selectedService ? selectedService.nameFr : submittedData.serviceId
            }\nJour souhaité : ${submittedData.preferredDay}${
              submittedData.reason ? `\nPrécision : ${submittedData.reason}` : ''
            }`
          : `Hello HDBA, appointment / orientation request:\nPatient: ${submittedData.fullName}\nPhone: ${submittedData.phone}\nSpecialty: ${
              selectedService ? selectedService.nameEn : submittedData.serviceId
            }\nPreferred day: ${submittedData.preferredDay}${
              submittedData.reason ? `\nNote: ${submittedData.reason}` : ''
            }`
      )
    : '';

  if (submittedData) {
    return (
      <div className="p-5 sm:p-6 md:p-8 rounded-[24px] hdba-surface space-y-5">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" style={{ color: 'var(--hdba-primary)' }} />
          <div className="space-y-1">
            <h3 className="font-display text-xl font-semibold">{t('appointment.successTitle')}</h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--hdba-muted)' }}>
              {t('appointment.successText')}
            </p>
          </div>
        </div>

        <dl className="p-4 rounded-[18px] hdba-surface-alt space-y-2 text-sm">
          <div className="flex justify-between gap-4">
            <dt style={{ color: 'var(--hdba-muted)' }}>{t('appointment.fullName')}</dt>
            <dd className="font-semibold text-right">{submittedData.fullName}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt style={{ color: 'var(--hdba-muted)' }}>{t('appointment.service')}</dt>
            <dd className="font-semibold text-right">
              {selectedService ? (isFr ? selectedService.nameFr : selectedService.nameEn) : submittedData.serviceId}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt style={{ color: 'var(--hdba-muted)' }}>{t('appointment.preferredDay')}</dt>
            <dd className="font-semibold text-right">{submittedData.preferredDay}</dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`${HDBA_INSTITUTION.whatsappHref}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-[16px] text-white text-sm font-semibold transition-transform active:scale-[0.98]"
            style={{ backgroundColor: 'var(--hdba-primary)' }}
          >
            <MessageCircle className="w-4 h-4" />
            {t('appointment.sendWhatsapp')}
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedData(null);
              reset({
                fullName: '',
                phone: '',
                serviceId: 'cardiologie',
                preferredDay: dayOptions[0],
                reason: '',
              });
            }}
            className="inline-flex items-center gap-2 px-4 py-3 rounded-[16px] hdba-surface-alt text-sm font-semibold cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            {t('appointment.newRequest')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="p-5 sm:p-6 md:p-8 rounded-[24px] hdba-surface space-y-5"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5 min-w-0">
          <label htmlFor="hdba-fullname" className="block text-sm font-semibold">
            {t('appointment.fullName')}
          </label>
          <input
            id="hdba-fullname"
            type="text"
            autoComplete="name"
            placeholder={isFr ? 'Ex. Nguemo Marie' : 'e.g. Marie Nguemo'}
            {...register('fullName')}
            className="w-full px-4 py-3 rounded-[14px] hdba-surface-alt text-sm focus:outline-none"
          />
          {errors.fullName && (
            <p role="alert" className="text-xs font-medium" style={{ color: 'var(--hdba-emergency)' }}>
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5 min-w-0">
          <label htmlFor="hdba-phone" className="block text-sm font-semibold">
            {t('appointment.phone')}
          </label>
          <input
            id="hdba-phone"
            type="tel"
            autoComplete="tel"
            placeholder="6XX XX XX XX"
            {...register('phone')}
            className="w-full px-4 py-3 rounded-[14px] hdba-surface-alt text-sm tabular-nums focus:outline-none"
          />
          {errors.phone && (
            <p role="alert" className="text-xs font-medium" style={{ color: 'var(--hdba-emergency)' }}>
              {errors.phone.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5 min-w-0">
          <label htmlFor="hdba-service" className="block text-sm font-semibold">
            {t('appointment.service')}
          </label>
          <select
            id="hdba-service"
            {...register('serviceId')}
            className="w-full px-4 py-3 rounded-[14px] hdba-surface-alt text-sm focus:outline-none"
          >
            {MEDICAL_SERVICES.map((srv) => (
              <option key={srv.id} value={srv.id}>
                {isFr ? srv.nameFr : srv.nameEn}
              </option>
            ))}
          </select>
          {errors.serviceId && (
            <p role="alert" className="text-xs font-medium" style={{ color: 'var(--hdba-emergency)' }}>
              {errors.serviceId.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5 min-w-0">
          <label htmlFor="hdba-day" className="block text-sm font-semibold">
            {t('appointment.preferredDay')}
          </label>
          <select
            id="hdba-day"
            {...register('preferredDay')}
            className="w-full px-4 py-3 rounded-[14px] hdba-surface-alt text-sm focus:outline-none"
          >
            {dayOptions.map((day) => (
              <option key={day} value={day}>
                {day}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="hdba-reason" className="block text-sm font-semibold">
          {t('appointment.reason')}
        </label>
        <textarea
          id="hdba-reason"
          rows={3}
          placeholder={
            isFr
              ? 'Précisez si vous disposez d’une ordonnance ou d’un examen à programmer (ECG, échographie, scanner)...'
              : 'Specify if you have a referral or test to schedule (ECG, ultrasound, CT scan)...'
          }
          {...register('reason')}
          className="w-full px-4 py-3 rounded-[14px] hdba-surface-alt text-sm focus:outline-none"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <p className="text-xs" style={{ color: 'var(--hdba-muted)' }}>
          {isFr ? HDBA_INSTITUTION.consultationHoursRuleFr : HDBA_INSTITUTION.consultationHoursRuleEn}
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[16px] text-white text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 transition-transform active:scale-[0.98]"
          style={{ backgroundColor: 'var(--hdba-primary)' }}
        >
          {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
          <span>{isSubmitting ? t('appointment.submitting') : t('appointment.submit')}</span>
        </button>
      </div>
    </form>
  );
}
