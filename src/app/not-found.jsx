'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/Components/ui/card';

export default function NotFound({ homePath = '/' }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-100 px-6 py-12 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="max-w-md w-full"
      >
        <Card className="shadow-lg border-0 rounded-3xl overflow-hidden backdrop-blur-sm bg-white/90">
          <CardContent className="flex flex-col items-center p-8">
            <div className="bg-red-100 text-red-600 p-4 rounded-full mb-6">
              <AlertTriangle className="w-10 h-10" />
            </div>

            <motion.h1
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-5xl font-extrabold text-gray-900 tracking-tight mb-2"
            >
              404
            </motion.h1>

            <h2 className="text-xl font-medium text-gray-700 mb-4">Page Not Found</h2>

            <p className="text-gray-500 text-sm mb-8 leading-relaxed">
              The page you’re looking for doesn’t exist or might have been moved. Try going
              back to the homepage or exploring something new.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 w-full justify-center">
              <Link href={homePath}>
                <Button className="rounded-full px-6 py-2 text-sm font-medium shadow-sm">
                  Go Home
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  variant="outline"
                  className="rounded-full px-6 py-2 text-sm font-medium border-gray-300 hover:border-gray-400"
                >
                  Contact Support
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* <div className="mt-8 text-sm text-gray-500">
          <p className="mb-2">Here are a few helpful links:</p>
          <div className="flex flex-wrap justify-center gap-4 text-blue-600 font-medium">
            <Link href="/projects" className="hover:underline">
              Projects
            </Link>
            <Link href="/blog" className="hover:underline">
              Blog
            </Link>
            <Link href="/docs" className="hover:underline">
              Docs
            </Link>
            <Link href="/support" className="hover:underline">
              Support
            </Link>
          </div>
        </div> */}
      </motion.div>
    </div>
  );
}
