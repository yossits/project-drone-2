/**
 * עמוד Application - הגדרות אפליקציה
 * מציג הגדרות כלליות של האפליקציה, תצורה וניהול מערכת
 */
function ApplicationPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Application</h1>
      <div className="rounded-xl border border-border bg-card p-6">
        <p className="text-muted-foreground">
          Application settings will be displayed here.
        </p>
      </div>
    </div>
  );
}

export default ApplicationPage;
