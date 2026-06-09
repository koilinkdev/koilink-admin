import { useState } from "react";
import { X, AlertCircle, Upload } from "lucide-react";
import { useToast } from "./ToastProvider";

interface CreateTicketFormProps {
  onClose: () => void;
}

interface FormErrors {
  subject?: string;
  priority?: string;
  category?: string;
  description?: string;
  file?: string;
}

export function CreateTicketForm({ onClose }: CreateTicketFormProps) {
  const { showToast } = useToast();
  const [subject, setSubject] = useState("");
  const [priority, setPriority] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [fileError, setFileError] = useState("");

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    if (!priority) {
      newErrors.priority = "Please select a priority";
    }

    if (!category) {
      newErrors.category = "Please select a category";
    }

    if (description.length < 20) {
      newErrors.description = "Description must be at least 20 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBlur = (field: string) => {
    setTouched({ ...touched, [field]: true });
    validate();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mark all fields as touched
    setTouched({
      subject: true,
      priority: true,
      category: true,
      description: true,
    });

    if (validate()) {
      showToast(
        "success",
        "Ticket created successfully",
        `Ticket #T-1050 has been created and assigned.`
      );
      onClose();
    } else {
      showToast(
        "error",
        "Validation failed",
        "Please fix the errors in the form before submitting."
      );
    }
  };

  const handleFileUpload = () => {
    // Simulate file too large error
    setFileError("screenshot.png exceeds 10MB limit. Max file size is 10MB.");
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 p-3 sm:p-4">
      <div className="mx-auto flex h-full w-full max-w-2xl items-center justify-center">
        <div className="flex w-full max-h-[calc(100vh-1.5rem)] flex-col rounded-lg border border-border bg-card p-4 shadow-xl sm:max-h-[calc(100vh-2rem)] sm:p-6">
          <div className="mb-4 flex shrink-0 items-center justify-between sm:mb-6">
          <div>
            <h3 className="text-lg font-bold text-foreground">
              Create Support Ticket
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Fill out the form below to submit a ticket
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-md p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
          </div>

          <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
            <div className="minimal-scrollbar flex-1 space-y-5 overflow-y-auto pr-1">
              {/* Subject */}
              <div className="space-y-2">
                <label className="block text-sm text-foreground">
                  Subject <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  className={`w-full rounded-lg border ${
                    touched.subject && errors.subject
                      ? "border-rose-500 ring-1 ring-rose-500"
                      : "border-border"
                  } bg-background px-3 py-2 text-foreground outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-primary`}
                  placeholder="Brief description of your issue"
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (touched.subject) validate();
                  }}
                  onBlur={() => handleBlur("subject")}
                />
                {touched.subject && errors.subject && (
                  <div className="flex items-center gap-1.5 text-xs text-rose-500">
                    <AlertCircle className="h-3 w-3" />
                    <span>{errors.subject}</span>
                  </div>
                )}
              </div>

              {/* Priority */}
              <div className="space-y-2">
                <label className="block text-sm text-foreground">
                  Priority <span className="text-rose-500">*</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {["Low", "Medium", "High", "Urgent"].map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => {
                        setPriority(p);
                        setTouched({ ...touched, priority: true });
                        validate();
                      }}
                      onBlur={() => handleBlur("priority")}
                      className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                        priority === p
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background text-muted-foreground hover:bg-accent"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
                {touched.priority && errors.priority && (
                  <div className="flex items-center gap-1.5 text-xs text-rose-500">
                    <AlertCircle className="h-3 w-3" />
                    <span>{errors.priority}</span>
                  </div>
                )}
              </div>

              {/* Category */}
              <div className="space-y-2">
                <label className="block text-sm text-foreground">
                  Category <span className="text-rose-500">*</span>
                </label>
                <select
                  className={`w-full rounded-lg border ${
                    touched.category && errors.category
                      ? "border-rose-500 ring-1 ring-rose-500"
                      : "border-border"
                  } bg-background px-3 py-2 text-foreground outline-none focus:ring-2 focus:ring-primary`}
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    if (touched.category) validate();
                  }}
                  onBlur={() => handleBlur("category")}
                >
                  <option value="">Select a category...</option>
                  <option value="technical">Technical Issue</option>
                  <option value="billing">Billing</option>
                  <option value="feature">Feature Request</option>
                  <option value="other">Other</option>
                </select>
                {touched.category && errors.category && (
                  <div className="flex items-center gap-1.5 text-xs text-rose-500">
                    <AlertCircle className="h-3 w-3" />
                    <span>{errors.category}</span>
                  </div>
                )}
              </div>

              {/* Description */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block text-sm text-foreground">
                    Description <span className="text-rose-500">*</span>
                  </label>
                  <span className="text-xs text-muted-foreground">
                    {description.length}/20
                  </span>
                </div>
                <textarea
                  className={`w-full rounded-lg border ${
                    touched.description && errors.description
                      ? "border-rose-500 ring-1 ring-rose-500"
                      : "border-border"
                  } bg-background px-3 py-2 text-foreground outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-primary`}
                  placeholder="Provide detailed information about your issue"
                  rows={4}
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    if (touched.description) validate();
                  }}
                  onBlur={() => handleBlur("description")}
                />
                {touched.description && errors.description && (
                  <div className="flex items-center gap-1.5 text-xs text-rose-500">
                    <AlertCircle className="h-3 w-3" />
                    <span>{errors.description}</span>
                  </div>
                )}
              </div>

              {/* File Attachment */}
              <div className="space-y-2">
                <label className="block text-sm text-foreground">Attachments</label>
                <div className="rounded-lg border border-border bg-background p-4">
                  <button
                    type="button"
                    onClick={handleFileUpload}
                    className="flex w-full items-center justify-center gap-2 py-4"
                  >
                    <Upload className="h-5 w-5 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      Click to upload or drag and drop
                    </span>
                  </button>
                  {fileError && (
                    <div className="mt-3 rounded-lg border border-rose-500/20 bg-rose-500/5 p-3">
                      <div className="flex items-start gap-2">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-rose-500">
                            screenshot.png
                          </p>
                          <p className="mt-1 text-xs text-rose-500">{fileError}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Submit Buttons */}
            <div className="mt-4 flex shrink-0 gap-3 border-t border-border pt-4">
              <button
                type="submit"
                className="h-10 rounded-lg border-2 border-transparent bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                Submit Ticket
              </button>
              <button
                type="button"
                onClick={onClose}
                className="h-10 rounded-lg border-2 border-border bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-accent"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
