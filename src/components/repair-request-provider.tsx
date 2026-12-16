import * as Dialog from "@radix-ui/react-dialog";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  Clock3,
  MapPin,
  Search,
  Send,
  Siren,
  UserRound,
  X,
} from "lucide-react";
import {
  createContext,
  useContext,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

import { createRepairRequest } from "@/lib/repair-requests.functions";
import { repairRequestSchema, type RepairRequestInput } from "@/lib/repair-request-schema";
import { getServiceById, getServiceProblems, services } from "@/lib/services";
import { ServiceIcon } from "./service-icon";

interface RepairRequestContextValue {
  openRequest: (serviceId?: string, problem?: string) => void;
}

const RepairRequestContext = createContext<RepairRequestContextValue | null>(null);

export function useRepairRequest() {
  const context = useContext(RepairRequestContext);
  if (!context) throw new Error("useRepairRequest must be used inside RepairRequestProvider");
  return context;
}

type Step = 1 | 2 | 3;

export function RepairRequestProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>(1);
  const [serviceId, setServiceId] = useState("");
  const [problem, setProblem] = useState("");
  const [search, setSearch] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [preferredTime, setPreferredTime] = useState<RepairRequestInput["preferredTime"]>("hoy");
  const [urgent, setUrgent] = useState(false);
  const [website, setWebsite] = useState("");
  const [submittedPhone, setSubmittedPhone] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState("");
  const submitRepairRequest = useServerFn(createRepairRequest);

  const selectedService = getServiceById(serviceId);
  const filteredServices = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("es");
    if (!query) return services;
    return services.filter((service) =>
      `${service.name} ${service.description} ${service.problems.join(" ")}`
        .toLocaleLowerCase("es")
        .includes(query),
    );
  }, [search]);

  const mutation = useMutation({
    mutationFn: (input: RepairRequestInput) => submitRepairRequest({ data: input }),
    onSuccess: (result, input) => {
      if (result.ok) {
        setSubmittedPhone(input.phone);
        setSubmitError("");
      } else {
        setSubmitError("No hemos podido enviar la solicitud. Inténtalo de nuevo.");
      }
    },
    onError: () => {
      setSubmitError("No hemos podido enviar la solicitud. Revisa tu conexión e inténtalo de nuevo.");
    },
  });

  function openRequest(nextServiceId?: string, nextProblem?: string) {
    toast.dismiss();
    const nextService = nextServiceId ? getServiceById(nextServiceId) : undefined;
    setServiceId(nextService?.id ?? "");
    setProblem(nextProblem ?? "");
    setSearch("");
    setSubmittedPhone(null);
    setSubmitError("");
    setStep(nextService && nextProblem ? 3 : nextService ? 2 : 1);
    setOpen(true);
  }

  function selectService(nextServiceId: string) {
    setServiceId(nextServiceId);
    setProblem("");
    setSubmitError("");
    setStep(2);
  }

  function selectProblem(nextProblem: string) {
    setProblem(nextProblem);
    setSubmitError("");
    setStep(3);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedService || !problem || mutation.isPending) return;

    const input: RepairRequestInput = {
      customerName,
      phone,
      address,
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      problem,
      preferredTime,
      urgent,
      website,
    };
    const validation = repairRequestSchema.safeParse(input);
    if (!validation.success) {
      setSubmitError(validation.error.issues[0]?.message ?? "Revisa los datos del formulario.");
      return;
    }

    setSubmitError("");
    mutation.mutate(validation.data);
  }

  const title = submittedPhone
    ? "Solicitud recibida"
    : step === 1
      ? "¿Qué hay que reparar?"
      : step === 2
        ? "¿Qué le pasa?"
        : "¿Dónde y cuándo vamos?";

  return (
    <RepairRequestContext.Provider value={{ openRequest }}>
      {children}
      <Dialog.Root
        open={open}
        onOpenChange={(nextOpen) => {
          if (!nextOpen && mutation.isPending) return;
          setOpen(nextOpen);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[80] bg-overlay backdrop-blur-sm data-[state=open]:animate-fade-in" />
          <Dialog.Content className="fixed top-1/2 left-1/2 z-[90] max-h-[94svh] w-[calc(100%-1rem)] max-w-3xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[1.75rem] border border-border bg-card text-card-foreground shadow-2xl focus:outline-none sm:w-[calc(100%-2rem)] sm:rounded-[2rem]">
            <Dialog.Close
              disabled={mutation.isPending}
              className="absolute top-4 right-4 z-10 grid size-12 place-items-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-secondary disabled:opacity-50"
              aria-label="Cerrar solicitud"
            >
              <X className="size-6" />
            </Dialog.Close>

            {submittedPhone ? (
              <div className="px-6 py-14 text-center sm:px-14 sm:py-16">
                <span className="mx-auto grid size-24 place-items-center rounded-full bg-success-soft text-success">
                  <CheckCircle2 className="size-12" strokeWidth={1.8} />
                </span>
                <Dialog.Title className="mt-8 font-display text-5xl leading-[0.95] tracking-tight sm:text-6xl">
                  Recibido.
                </Dialog.Title>
                <Dialog.Description className="mx-auto mt-5 max-w-lg text-xl leading-relaxed font-semibold sm:text-2xl">
                  Te llamamos al <span className="text-primary">{submittedPhone}</span>
                </Dialog.Description>
                <div className="mx-auto mt-8 max-w-lg rounded-3xl bg-secondary p-6 text-left text-lg">
                  <p className="font-bold">Resumen de tu solicitud</p>
                  <dl className="mt-4 space-y-3">
                    <div className="grid grid-cols-[6rem_1fr] gap-3">
                      <dt className="text-muted-foreground">Servicio</dt>
                      <dd className="font-semibold">{selectedService?.name}</dd>
                    </div>
                    <div className="grid grid-cols-[6rem_1fr] gap-3">
                      <dt className="text-muted-foreground">Problema</dt>
                      <dd className="font-semibold">{problem}</dd>
                    </div>
                    <div className="grid grid-cols-[6rem_1fr] gap-3">
                      <dt className="text-muted-foreground">Cuándo</dt>
                      <dd className="font-semibold capitalize">
                        {preferredTime}
                        {urgent ? " · Urgente" : ""}
                      </dd>
                    </div>
                  </dl>
                </div>
                <Dialog.Close className="mt-8 inline-flex min-h-16 w-full items-center justify-center gap-3 rounded-2xl bg-primary px-8 text-lg font-extrabold text-primary-foreground transition-colors hover:bg-primary-strong sm:w-auto">
                  <Check className="size-6" /> Entendido
                </Dialog.Close>
              </div>
            ) : (
              <>
                <div className="border-b border-border px-6 pt-7 pb-5 sm:px-10">
                  <p className="text-xs font-extrabold tracking-[0.18em] text-primary uppercase">
                    Pedir una reparación
                  </p>
                  <div className="mt-5 flex max-w-md items-center gap-2 pr-12" aria-label={`Paso ${step} de 3`}>
                    {["Servicio", "Problema", "Tus datos"].map((label, index) => {
                      const itemStep = (index + 1) as Step;
                      return (
                        <div key={label} className="flex min-w-0 flex-1 items-center gap-2">
                          <span
                            className={`grid size-8 shrink-0 place-items-center rounded-full text-sm font-extrabold ${
                              itemStep <= step ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
                            }`}
                          >
                            {itemStep < step ? <Check className="size-4" /> : itemStep}
                          </span>
                          <span className={`hidden truncate text-xs font-bold sm:block ${itemStep <= step ? "text-foreground" : "text-muted-foreground"}`}>
                            {label}
                          </span>
                          {index < 2 && <span className="h-px min-w-3 flex-1 bg-border" />}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="px-6 py-7 sm:px-10 sm:py-9">
                  <Dialog.Title className="pr-10 font-display text-4xl leading-none tracking-tight sm:text-5xl">
                    {title}
                  </Dialog.Title>
                  <Dialog.Description className="mt-3 text-lg text-muted-foreground">
                    {step === 1 && "Elige un aparato o una reparación del hogar."}
                    {step === 2 && `Marca la opción más parecida para ${selectedService?.name.toLocaleLowerCase("es")}.`}
                    {step === 3 && "Solo necesitamos estos datos para contactar contigo."}
                  </Dialog.Description>

                  {step === 1 && (
                    <div className="mt-7">
                      <label htmlFor="service-search" className="relative block">
                        <span className="sr-only">Buscar un servicio</span>
                        <Search className="pointer-events-none absolute top-1/2 left-5 size-6 -translate-y-1/2 text-muted-foreground" />
                        <input
                          id="service-search"
                          type="search"
                          value={search}
                          onChange={(event) => setSearch(event.target.value)}
                          placeholder="Buscar: nevera, enchufe, fuga..."
                          className="min-h-16 w-full rounded-2xl border border-input bg-background pr-5 pl-14 text-lg font-medium outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-3 focus:ring-ring/30"
                        />
                      </label>
                      <div className="mt-5 grid max-h-[46svh] gap-3 overflow-y-auto pr-1 sm:grid-cols-2">
                        {filteredServices.map((service) => (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => selectService(service.id)}
                            className="group flex min-h-[4.75rem] items-center gap-4 rounded-2xl border border-border bg-background p-4 text-left text-lg font-bold transition-colors hover:border-primary hover:bg-primary-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                          >
                            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                              <ServiceIcon name={service.icon} />
                            </span>
                            <span className="min-w-0 flex-1">{service.name}</span>
                            <ChevronRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
                          </button>
                        ))}
                      </div>
                      {filteredServices.length === 0 && (
                        <div className="mt-5 rounded-2xl bg-secondary p-6 text-lg">
                          <p className="font-bold">No encontramos ese servicio.</p>
                          <p className="mt-2 text-muted-foreground">Prueba con otra palabra o elige “Manitas y montaje”.</p>
                        </div>
                      )}
                    </div>
                  )}

                  {step === 2 && selectedService && (
                    <div className="mt-7 grid gap-3 sm:grid-cols-2">
                      {getServiceProblems(selectedService).map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => selectProblem(item)}
                          className={`flex min-h-16 items-center justify-between gap-4 rounded-2xl border p-4 text-left text-lg font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                            item === problem
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border bg-background hover:border-primary hover:bg-primary-soft"
                          }`}
                          aria-pressed={item === problem}
                        >
                          {item}
                          <ArrowRight className={`size-5 shrink-0 ${item === problem ? "text-primary-foreground" : "text-primary"}`} />
                        </button>
                      ))}
                    </div>
                  )}

                  {step === 3 && selectedService && (
                    <form onSubmit={submit} className="mt-7">
                      <div className="mb-6 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl bg-secondary p-4">
                        <div className="min-w-0">
                          <p className="truncate text-lg font-extrabold">{selectedService.name}</p>
                          <p className="mt-1 text-base text-muted-foreground">{problem}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="min-h-11 rounded-xl px-3 text-base font-bold text-primary underline underline-offset-4"
                        >
                          Cambiar
                        </button>
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2">
                        <label className="block text-lg font-bold" htmlFor="request-name">
                          <span className="mb-2 flex items-center gap-2"><UserRound className="size-5 text-primary" /> Tu nombre</span>
                          <input
                            id="request-name"
                            required
                            minLength={2}
                            maxLength={100}
                            autoComplete="name"
                            value={customerName}
                            onChange={(event) => setCustomerName(event.target.value)}
                            className="min-h-16 w-full rounded-2xl border border-input bg-background px-4 text-lg font-medium outline-none focus:border-primary focus:ring-3 focus:ring-ring/30"
                          />
                        </label>
                        <label className="block text-lg font-bold" htmlFor="request-phone">
                          <span className="mb-2 block">Teléfono</span>
                          <input
                            id="request-phone"
                            required
                            minLength={6}
                            maxLength={30}
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            value={phone}
                            onChange={(event) => setPhone(event.target.value)}
                            className="min-h-16 w-full rounded-2xl border border-input bg-background px-4 text-lg font-medium outline-none focus:border-primary focus:ring-3 focus:ring-ring/30"
                          />
                        </label>
                      </div>

                      <label className="mt-5 block text-lg font-bold" htmlFor="request-address">
                        <span className="mb-2 flex items-center gap-2"><MapPin className="size-5 text-primary" /> Dirección de la reparación</span>
                        <input
                          id="request-address"
                          required
                          minLength={5}
                          maxLength={240}
                          autoComplete="street-address"
                          value={address}
                          onChange={(event) => setAddress(event.target.value)}
                          placeholder="Calle, número, piso y localidad"
                          className="min-h-16 w-full rounded-2xl border border-input bg-background px-4 text-lg font-medium outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-3 focus:ring-ring/30"
                        />
                      </label>

                      <fieldset className="mt-6">
                        <legend className="flex items-center gap-2 text-lg font-bold"><Clock3 className="size-5 text-primary" /> ¿Cuándo te viene bien?</legend>
                        <div className="mt-3 grid grid-cols-3 gap-2">
                          {(["hoy", "mañana", "esta semana"] as const).map((time) => (
                            <button
                              key={time}
                              type="button"
                              aria-pressed={preferredTime === time}
                              onClick={() => setPreferredTime(time)}
                              className={`min-h-14 rounded-2xl border px-2 text-base font-extrabold capitalize transition-colors sm:text-lg ${
                                preferredTime === time
                                  ? "border-primary bg-primary text-primary-foreground"
                                  : "border-input bg-background hover:bg-secondary"
                              }`}
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      </fieldset>

                      <fieldset className="mt-6">
                        <legend className="flex items-center gap-2 text-lg font-bold"><Siren className="size-5 text-primary" /> ¿Es urgente?</legend>
                        <div className="mt-3 grid grid-cols-2 gap-3">
                          {[{ label: "Sí, es urgente", value: true }, { label: "No", value: false }].map((option) => (
                            <button
                              key={option.label}
                              type="button"
                              aria-pressed={urgent === option.value}
                              onClick={() => setUrgent(option.value)}
                              className={`min-h-14 rounded-2xl border px-4 text-lg font-extrabold transition-colors ${
                                urgent === option.value
                                  ? "border-primary bg-primary text-primary-foreground"
                                  : "border-input bg-background hover:bg-secondary"
                              }`}
                            >
                              {option.label}
                            </button>
                          ))}
                        </div>
                      </fieldset>

                      <label className="hidden" aria-hidden="true">
                        No rellenes este campo
                        <input tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
                      </label>

                      {submitError && (
                        <p role="alert" className="mt-5 flex items-start gap-3 rounded-2xl bg-destructive-soft p-4 text-lg font-semibold text-destructive">
                          <CircleAlert className="mt-0.5 size-6 shrink-0" /> {submitError}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={mutation.isPending}
                        className="mt-7 inline-flex min-h-[4.5rem] w-full items-center justify-center gap-3 rounded-2xl bg-primary px-7 text-xl font-extrabold text-primary-foreground shadow-[var(--shadow-cta)] transition-colors hover:bg-primary-strong disabled:cursor-wait disabled:opacity-65"
                      >
                        <Send className="size-6" />
                        {mutation.isPending ? "Enviando solicitud..." : "Enviar solicitud"}
                      </button>
                      <p className="mt-4 text-center text-base leading-relaxed text-muted-foreground">
                        Sin registro. Usaremos estos datos solo para gestionar tu solicitud.
                      </p>
                    </form>
                  )}

                  {step > 1 && (
                    <button
                      type="button"
                      onClick={() => setStep((step - 1) as Step)}
                      className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-xl px-2 text-lg font-bold text-muted-foreground hover:text-foreground"
                    >
                      <ArrowLeft className="size-5" /> Volver
                    </button>
                  )}
                </div>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </RepairRequestContext.Provider>
  );
}
