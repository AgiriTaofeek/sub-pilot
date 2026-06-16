import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { TopNav } from '../components/layout/TopNav'
import { isAuthenticated } from '../utils/auth'
import {
  AnalyticsPage,
  ApiKeysPage,
  AuthPage,
  CustomersPage,
  DocsPage,
  DunningPage,
  EventsPage,
  HostedPlanPage,
  HostedPlanSuccessPage,
  HomePage,
  InvoicesPage,
  PlanDetailPage,
  PlansListPage,
  PortalCancelConfirmedPage,
  PortalCancelPage,
  PortalInvoicesPage,
  PortalPaymentUpdatedPage,
  PortalUpdatePaymentPage,
  ConsoleOverviewPage,
  SettingsPage,
  SubscriberPortalPage,
  SubscriptionDetailPage,
  SubscriptionsListPage,
  WebhookDetailPage,
  WebhooksPage,
} from '../pages'

export function AppContent() {
  const location = useLocation()
  const isConsoleRoute = location.pathname.startsWith('/app')
  const isAuthRoute = location.pathname === '/signup' || location.pathname === '/login'
  const isHostedPlanRoute = location.pathname.startsWith('/plans/')
  const loginRedirect = `/login?next=${encodeURIComponent(location.pathname + location.search)}`

  if (isConsoleRoute && !isAuthenticated()) {
    return <Navigate to={loginRedirect} replace />
  }

  if (isConsoleRoute) {
    return (
      <Routes>
        <Route path="/app/overview" element={<ConsoleOverviewPage />} />
        <Route path="/app/plans" element={<PlansListPage />} />
        <Route path="/app/plans/:id" element={<PlanDetailPage />} />
        <Route path="/app/subscriptions" element={<SubscriptionsListPage />} />
        <Route path="/app/subscriptions/:id" element={<SubscriptionDetailPage />} />
        <Route path="/app/webhooks/:id" element={<WebhookDetailPage />} />
        <Route path="/app/webhooks" element={<WebhooksPage />} />
        <Route path="/app/customers" element={<CustomersPage />} />
        <Route path="/app/invoices" element={<InvoicesPage />} />
        <Route path="/app/events" element={<EventsPage />} />
        <Route path="/app/analytics" element={<AnalyticsPage />} />
        <Route path="/app/settings" element={<SettingsPage />} />
        <Route path="/app/settings/api-keys" element={<ApiKeysPage />} />
        <Route path="/app/settings/dunning" element={<DunningPage />} />
        <Route path="/app" element={<Navigate to="/app/overview" replace />} />
        <Route path="*" element={<Navigate to="/app/overview" replace />} />
      </Routes>
    )
  }

  if (isAuthRoute) {
    return (
      <Routes>
        <Route path="/signup" element={<AuthPage mode="signup" />} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="*" element={<Navigate to="/signup" replace />} />
      </Routes>
    )
  }

  if (isHostedPlanRoute) {
    return (
      <Routes>
        <Route path="/plans/:merchant_slug/:plan_slug" element={<HostedPlanPage />} />
        <Route
          path="/plans/:merchant_slug/:plan_slug/success"
          element={<HostedPlanSuccessPage />}
        />
        <Route path="/portal/:subscription_token" element={<SubscriberPortalPage />} />
        <Route
          path="/portal/:subscription_token/update-payment/confirmed"
          element={<PortalPaymentUpdatedPage />}
        />
        <Route
          path="/portal/:subscription_token/cancel/confirmed"
          element={<PortalCancelConfirmedPage />}
        />
        <Route path="/portal/:subscription_token/invoices" element={<PortalInvoicesPage />} />
        <Route
          path="/portal/:subscription_token/update-payment"
          element={<PortalUpdatePaymentPage />}
        />
        <Route path="/portal/:subscription_token/cancel" element={<PortalCancelPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    )
  }

  return (
    <>
      <TopNav />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/docs" element={<DocsPage />} />
        <Route path="/signup" element={<AuthPage mode="signup" />} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/plans/:merchant_slug/:plan_slug" element={<HostedPlanPage />} />
        <Route
          path="/plans/:merchant_slug/:plan_slug/success"
          element={<HostedPlanSuccessPage />}
        />
        <Route path="/portal/:subscription_token" element={<SubscriberPortalPage />} />
        <Route
          path="/portal/:subscription_token/update-payment/confirmed"
          element={<PortalPaymentUpdatedPage />}
        />
        <Route
          path="/portal/:subscription_token/cancel/confirmed"
          element={<PortalCancelConfirmedPage />}
        />
        <Route path="/portal/:subscription_token/invoices" element={<PortalInvoicesPage />} />
        <Route
          path="/portal/:subscription_token/update-payment"
          element={<PortalUpdatePaymentPage />}
        />
        <Route path="/portal/:subscription_token/cancel" element={<PortalCancelPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
