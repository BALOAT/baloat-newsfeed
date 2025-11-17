

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t dark:border-gray-800 mt-12">
      <div className="container mx-auto px-4 py-10">
        {/* <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2"> */}
        <div className="flex flex-col md:flex-row justify-center md:justify-center gap-6">
          <div>
            <h4 className="text-sm font-semibold mb-2">About us</h4>
            {/* <p className="text-xs text-gray-600 dark:text-gray-300">We deliver latest news and insights from around the world.</p> */}
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-2">Contact</h4>
            {/* <ul className="text-xs text-gray-600 dark:text-gray-300 space-y-1">
              <li>Email: <a href="mailto:info@newstoday.example" className="text-blue-600">info@newstoday.example</a></li>
              <li>Phone: <span className="">+1 (555) 123-4567</span></li>
            </ul> */}
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-2">Privacy</h4>
            {/* <ul className="text-xs text-gray-600 dark:text-gray-300 space-y-1">
              <li><a href="/privacy" className="hover:underline">Privacy Policy</a></li>
              <li><a href="/terms" className="hover:underline">Terms of Service</a></li>
            </ul> */}
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-2">Follow</h4>
            {/* <ul className="text-xs text-gray-600 dark:text-gray-300 space-y-1">
              <li><a href="#" className="hover:underline">Twitter</a></li>
              <li><a href="#" className="hover:underline">Facebook</a></li>
            </ul> */}
          </div>
        </div>

        <div className="mt-2 dark:border-gray-800 pt-4 text-center">
          <p className="text-xs text-gray-600 dark:text-gray-300">&copy; {year} News Today. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
