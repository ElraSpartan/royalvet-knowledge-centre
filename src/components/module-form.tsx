"use client";

import { useActionState, useState } from "react";
import type { Messages } from "@/i18n/en";
import { CATEGORIES, JOB_ROLES, MARKETS, type ModuleFormValues } from "@/lib/constants";
import { errorText } from "@/lib/labels";
import { saveModule, type ModuleActionState } from "@/server/module-actions";
import { SubmitButton } from "./submit-button";
import { fieldClass, labelClass, primaryButtonClass, secondaryButtonClass } from "./ui";

const initialState: ModuleActionState = {};

function categoryKey(category: ModuleFormValues["category"]) {
  switch (category) {
    case "CLINICAL":
      return "clinical" as const;
    case "COMMUNICATION":
      return "communication" as const;
    case "SAFETY":
      return "safety" as const;
    case "SOFTWARE":
      return "software" as const;
  }
}

export function ModuleForm({
  messages,
  initial,
}: {
  messages: Messages;
  initial: ModuleFormValues;
}) {
  const [state, action] = useActionState(saveModule, initialState);
  const [sections, setSections] = useState(initial.sections.length > 0 ? initial.sections : [{ heading: "", body: "" }]);
  const error = errorText(messages, state.error);

  function updateSection(index: number, key: "heading" | "body", value: string) {
    setSections((current) => current.map((section, item) => (item === index ? { ...section, [key]: value } : section)));
  }

  return (
    <form action={action} className="space-y-6">
      {initial.id ? <input type="hidden" name="id" value={initial.id} /> : null}
      {error ? (
        <p role="alert" className="rounded-lg border border-danger/30 bg-white px-3 py-2 text-sm font-medium text-danger">
          {error}
        </p>
      ) : null}

      <div>
        <label className={labelClass} htmlFor="title">
          {messages.fieldTitle}
        </label>
        <input id="title" name="title" required minLength={3} maxLength={140} defaultValue={initial.title} className={fieldClass} />
      </div>
      <div>
        <label className={labelClass} htmlFor="description">
          {messages.fieldDescription}
        </label>
        <textarea
          id="description"
          name="description"
          required
          minLength={10}
          maxLength={2000}
          rows={4}
          defaultValue={initial.description}
          className={fieldClass}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="category">
            {messages.category}
          </label>
          <select id="category" name="category" defaultValue={initial.category} className={fieldClass}>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {messages.categories[categoryKey(category)]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="durationMinutes">
            {messages.durationMinutes}
          </label>
          <input
            id="durationMinutes"
            name="durationMinutes"
            type="number"
            required
            min={5}
            max={240}
            defaultValue={initial.durationMinutes}
            className={fieldClass}
          />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="videoUrl">
            {messages.videoUrl}
          </label>
          <input id="videoUrl" name="videoUrl" type="url" defaultValue={initial.videoUrl} className={fieldClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="pdfUrl">
            {messages.pdfUrl}
          </label>
          <input id="pdfUrl" name="pdfUrl" type="url" defaultValue={initial.pdfUrl} className={fieldClass} />
        </div>
      </div>

      <fieldset>
        <legend className={labelClass}>{messages.markets}</legend>
        <div className="mt-2 flex flex-wrap gap-4">
          {MARKETS.map((market) => (
            <label key={market} className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
              <input type="checkbox" name="markets" value={market} defaultChecked={initial.markets.includes(market)} className="size-4" />
              {market === "CA" ? messages.canada : messages.unitedStates}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className={labelClass}>{messages.roles}</legend>
        <div className="mt-2 flex flex-col gap-2">
          {JOB_ROLES.map((role) => (
            <label key={role} className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
              <input type="checkbox" name="roles" value={role} defaultChecked={initial.roles.includes(role)} className="size-4" />
              {role === "VET_TECH" ? messages.vetTech : role === "RECEPTIONIST" ? messages.receptionist : messages.assistant}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className={labelClass}>{messages.sections}</legend>
        {sections.map((section, index) => (
          <div key={index} className="rounded-2xl bg-white p-4 ring-1 ring-line">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-muted">
                {index + 1}
              </p>
              {sections.length > 1 ? (
                <button
                  type="button"
                  className="text-sm font-semibold text-danger"
                  onClick={() => setSections((current) => current.filter((_, item) => item !== index))}
                >
                  {messages.removeSection}
                </button>
              ) : null}
            </div>
            <label className={`${labelClass} mt-3`} htmlFor={`heading-${index}`}>
              {messages.sectionHeading}
            </label>
            <input
              id={`heading-${index}`}
              name="sectionHeading"
              required
              minLength={2}
              maxLength={160}
              value={section.heading}
              onChange={(event) => updateSection(index, "heading", event.target.value)}
              className={fieldClass}
            />
            <label className={`${labelClass} mt-3`} htmlFor={`body-${index}`}>
              {messages.sectionBody}
            </label>
            <textarea
              id={`body-${index}`}
              name="sectionBody"
              required
              minLength={10}
              rows={5}
              value={section.body}
              onChange={(event) => updateSection(index, "body", event.target.value)}
              className={fieldClass}
            />
          </div>
        ))}
        <button
          type="button"
          className={secondaryButtonClass}
          onClick={() => setSections((current) => [...current, { heading: "", body: "" }])}
        >
          {messages.addSection}
        </button>
      </fieldset>

      <label className="flex items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-line">
        <input type="checkbox" name="isSample" defaultChecked={initial.isSample} className="mt-1 size-4" />
        <span>
          <span className="block text-sm font-semibold text-ink">{messages.sampleToggle}</span>
          <span className="mt-1 block text-sm leading-6 text-muted">{messages.sampleHelp}</span>
        </span>
      </label>

      <SubmitButton className={primaryButtonClass} pendingLabel={messages.saving}>
        {messages.saveModule}
      </SubmitButton>
    </form>
  );
}
